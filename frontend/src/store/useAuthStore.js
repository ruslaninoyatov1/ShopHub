import axios from "axios";
import { create } from "zustand";
import { persist } from "zustand/middleware";

import { api, apiBaseURL } from "../lib/api";
import { useCartStore } from "./useCartStore";

function applyAuthHeader(token) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
    return;
  }

  delete api.defaults.headers.common.Authorization;
}

const refreshApi = axios.create({
  baseURL: apiBaseURL
});

let refreshPromise = null;
let interceptorAttached = false;

async function requestTokenRefresh(refreshToken) {
  if (!refreshToken) {
    throw new Error("Refresh token mavjud emas.");
  }

  if (!refreshPromise) {
    refreshPromise = refreshApi.post("/auth/refresh/", {
      refresh: refreshToken
    });
  }

  try {
    const response = await refreshPromise;
    return response.data;
  } finally {
    refreshPromise = null;
  }
}

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthReady: false,
      isLoading: false,

      bootstrap: async () => {
        const token = get().accessToken;
        const refreshToken = get().refreshToken;

        if (!token) {
          applyAuthHeader(null);
          useCartStore.getState().clearCart();
          set({ isAuthReady: true });
          return;
        }

        applyAuthHeader(token);
        set({ isLoading: true });

        try {
          const { data } = await api.get("/users/me/");
          set({ user: data, isAuthReady: true, isLoading: false });
          try {
            await useCartStore.getState().hydrateCart();
          } catch (cartError) {
            console.error("Cart bootstrap failed", cartError);
            useCartStore.getState().clearCart();
          }
        } catch (error) {
          if (!refreshToken) {
            console.error("Auth bootstrap failed", error);
            get().clearAuth();
            return;
          }

          try {
            const refreshed = await requestTokenRefresh(refreshToken);
            get().setTokens({
              accessToken: refreshed.access,
              refreshToken: refreshed.refresh || refreshToken
            });

            const { data } = await api.get("/users/me/");
            set({ user: data, isAuthReady: true, isLoading: false });

            try {
              await useCartStore.getState().hydrateCart();
            } catch (cartError) {
              console.error("Cart bootstrap after refresh failed", cartError);
              useCartStore.getState().clearCart();
            }
          } catch (refreshError) {
            console.error("Auth bootstrap refresh failed", refreshError);
            get().clearAuth();
          }
        }
      },

      login: async ({ email, password }) => {
        set({ isLoading: true });
        try {
          const { data } = await api.post("/auth/login/", {
            email,
            password
          });

          applyAuthHeader(data.access);

          const profileResponse = await api.get("/users/me/");

          set({
            accessToken: data.access,
            refreshToken: data.refresh,
            user: profileResponse.data,
            isAuthReady: true,
            isLoading: false
          });
          try {
            await useCartStore.getState().hydrateCart();
          } catch (cartError) {
            console.error("Cart fetch after login failed", cartError);
            useCartStore.getState().clearCart();
          }

          return profileResponse.data;
        } catch (error) {
          set({ isLoading: false, isAuthReady: true });
          throw error;
        }
      },

      register: async ({ firstName, lastName, email, password, phone = "" }) => {
        set({ isLoading: true });

        try {
          await api.post("/auth/register/", {
            first_name: firstName,
            last_name: lastName,
            email,
            phone,
            password
          });

          return await get().login({ email, password });
        } catch (error) {
          set({ isLoading: false, isAuthReady: true });
          throw error;
        }
      },

      setUser: (user) => {
        set({ user });
      },

      setTokens: ({ accessToken, refreshToken }) => {
        applyAuthHeader(accessToken);
        set({
          accessToken,
          refreshToken: refreshToken ?? get().refreshToken
        });
      },

      refreshProfile: async () => {
        const { data } = await api.get("/users/me/");
        set({ user: data });
        return data;
      },

      logout: async () => {
        const refresh = get().refreshToken;

        try {
          if (refresh && get().accessToken) {
            applyAuthHeader(get().accessToken);
            await api.post("/auth/logout/", { refresh });
          }
        } catch (error) {
          console.error("Logout request failed", error);
        } finally {
          useCartStore.getState().clearCart();
          get().clearAuth();
        }
      },

      clearAuth: () => {
        applyAuthHeader(null);
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isAuthReady: true,
          isLoading: false
        });
      }
    }),
    {
      name: "shophub-auth",
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.accessToken) {
          applyAuthHeader(state.accessToken);
        }
      }
    }
  )
);

if (!interceptorAttached) {
  interceptorAttached = true;

  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;
      const status = error.response?.status;
      const requestUrl = originalRequest?.url || "";

      const shouldSkipRefresh =
        !originalRequest ||
        originalRequest._retry ||
        status !== 401 ||
        requestUrl.includes("/auth/login/") ||
        requestUrl.includes("/auth/register/") ||
        requestUrl.includes("/auth/refresh/") ||
        requestUrl.includes("/auth/logout/");

      if (shouldSkipRefresh) {
        return Promise.reject(error);
      }

      const { refreshToken } = useAuthStore.getState();

      if (!refreshToken) {
        useAuthStore.getState().clearAuth();
        return Promise.reject(error);
      }

      originalRequest._retry = true;

      try {
        const data = await requestTokenRefresh(refreshToken);

        useAuthStore.getState().setTokens({
          accessToken: data.access,
          refreshToken: data.refresh || refreshToken
        });

        originalRequest.headers = originalRequest.headers || {};
        originalRequest.headers.Authorization = `Bearer ${data.access}`;

        return api(originalRequest);
      } catch (refreshError) {
        useAuthStore.getState().clearAuth();
        return Promise.reject(refreshError);
      }
    }
  );
}

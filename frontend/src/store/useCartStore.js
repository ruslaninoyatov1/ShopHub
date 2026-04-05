import { create } from "zustand";

import { api } from "../lib/api";

function toNumber(value) {
  return Number(value || 0);
}

function normalizeCart(data = {}) {
  return {
    id: data.id ?? null,
    items: (data.items || []).map((item) => ({
      id: item.id,
      productId: item.product,
      slug: item.product_slug,
      name: item.product_name,
      brand: item.product_brand || "",
      image: item.product_image || "",
      variantId: item.variant,
      variantLabel: item.variant_label,
      quantity: item.quantity,
      stock: item.available_stock ?? 0,
      price: toNumber(item.price_at_time),
      lineTotal: toNumber(item.line_total)
    })),
    subtotal: toNumber(data.subtotal),
    shipping: toNumber(data.shipping),
    total: toNumber(data.total),
    updatedAt: data.updated_at || null
  };
}

export const useCartStore = create((set, get) => ({
  id: null,
  items: [],
  subtotal: 0,
  shipping: 0,
  total: 0,
  updatedAt: null,
  isLoading: false,

  applyCart: (data) => {
    set(normalizeCart(data));
  },

  hydrateCart: async () => {
    set({ isLoading: true });
    try {
      const { data } = await api.get("/cart/");
      set({ ...normalizeCart(data), isLoading: false });
      return data;
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  addItem: async (product, quantity = 1, variantId = null) => {
    set({ isLoading: true });
    try {
      const { data } = await api.post("/cart/add/", {
        product_id: product.id,
        variant_id: variantId,
        quantity
      });
      set({ ...normalizeCart(data), isLoading: false });
      return data;
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  updateQuantity: async (itemId, quantity) => {
    const item = get().items.find((entry) => entry.id === itemId);
    if (!item) {
      return;
    }

    const safeQuantity = Math.max(1, Math.min(quantity, item.stock || quantity));

    set({ isLoading: true });
    try {
      const { data } = await api.patch(`/cart/item/${itemId}/`, {
        quantity: safeQuantity
      });
      set({ ...normalizeCart(data), isLoading: false });
      return data;
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  removeItem: async (itemId) => {
    set({ isLoading: true });
    try {
      const { data } = await api.delete(`/cart/item/${itemId}/`);
      set({ ...normalizeCart(data), isLoading: false });
      return data;
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  clearCart: () => {
    set({
      id: null,
      items: [],
      subtotal: 0,
      shipping: 0,
      total: 0,
      updatedAt: null,
      isLoading: false
    });
  }
}));

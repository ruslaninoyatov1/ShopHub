import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],
      toggleItem: (product) => {
        const exists = get().items.some((item) => item.id === product.id);
        if (exists) {
          set({ items: get().items.filter((item) => item.id !== product.id) });
          return;
        }

        set({
          items: [
            ...get().items,
            {
              id: product.id,
              slug: product.slug,
              name: product.name,
              image: product.image,
              price: product.price,
              brand: product.brand
            }
          ]
        });
      },
      isInWishlist: (id) => get().items.some((item) => item.id === id)
    }),
    {
      name: "shophub-wishlist"
    }
  )
);

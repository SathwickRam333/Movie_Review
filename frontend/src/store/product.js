import { create } from "zustand";

// Change this URL to your backend API endpoint
const BASE_URL = "http://localhost:5000/api/products";

export const useProductStore = create((set, get) => ({
  products: [],

  // Fetch all products
  fetchProducts: async () => {
    try {
      const res = await fetch(BASE_URL);
      const data = await res.json();
      if (res.ok) {
        set({ products: data });
      } else {
        console.error("Fetch failed:", data.message);
      }
    } catch (error) {
      console.error("Error fetching products:", error.message);
    }
  },

  // Create a new product
  createProduct: async (newProduct) => {
    try {
      const res = await fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProduct),
      });

      const data = await res.json();

      if (res.ok) {
        // Add new product to state
        set((state) => ({ products: [...state.products, data] }));
        return { success: true, message: "Product created successfully!" };
      } else {
        return { success: false, message: data.message || "Failed to create product." };
      }
    } catch (error) {
      return { success: false, message: error.message };
    }
  },

  // Delete a product
  deleteProduct: async (productId) => {
    try {
      const res = await fetch(`${BASE_URL}/${productId}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (res.ok) {
        set((state) => ({
          products: state.products.filter((p) => p._id !== productId),
        }));
        return { success: true, message: "Product deleted successfully!" };
      } else {
        return { success: false, message: data.message || "Failed to delete product." };
      }
    } catch (error) {
      return { success: false, message: error.message };
    }
  },

  // Update a product
  updateProduct: async (productId, updatedProduct) => {
    try {
      const res = await fetch(`${BASE_URL}/${productId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedProduct),
      });

      const data = await res.json();

      if (res.ok) {
        set((state) => ({
          products: state.products.map((p) =>
            p._id === productId ? { ...p, ...updatedProduct } : p
          ),
        }));
        return { success: true, message: "Product updated successfully!" };
      } else {
        return { success: false, message: data.message || "Failed to update product." };
      }
    } catch (error) {
      return { success: false, message: error.message };
    }
  },
}));

import { create } from "zustand";
import { Product, InquiryBasketItem } from "@/types/product";
import { NURSERY_CONTACT } from "@/data/products";

interface InquiryStore {
  items: InquiryBasketItem[];
  isDrawerOpen: boolean;
  selectedProductForModal: Product | null;
  
  // Actions
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearBasket: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
  openProductModal: (product: Product) => void;
  closeProductModal: () => void;
  
  // Generators
  getWhatsAppInquiryUrl: (singleProduct?: Product) => string;
  getTotalItemsCount: () => number;
}

export const useInquiryBasket = create<InquiryStore>((set, get) => ({
  items: [],
  isDrawerOpen: false,
  selectedProductForModal: null,

  addItem: (product: Product, quantity = 1) => {
    set((state) => {
      const existingIndex = state.items.findIndex(
        (item) => item.product.id === product.id
      );
      if (existingIndex > -1) {
        const updated = [...state.items];
        updated[existingIndex].quantity += quantity;
        return { items: updated, isDrawerOpen: true };
      }
      return {
        items: [...state.items, { product, quantity }],
        isDrawerOpen: true,
      };
    });
  },

  removeItem: (productId: string) => {
    set((state) => ({
      items: state.items.filter((item) => item.product.id !== productId),
    }));
  },

  updateQuantity: (productId: string, quantity: number) => {
    if (quantity <= 0) {
      get().removeItem(productId);
      return;
    }
    set((state) => ({
      items: state.items.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      ),
    }));
  },

  clearBasket: () => {
    set({ items: [] });
  },

  openDrawer: () => set({ isDrawerOpen: true }),
  closeDrawer: () => set({ isDrawerOpen: false }),
  toggleDrawer: () => set((state) => ({ isDrawerOpen: !state.isDrawerOpen })),

  openProductModal: (product: Product) => set({ selectedProductForModal: product }),
  closeProductModal: () => set({ selectedProductForModal: null }),

  getTotalItemsCount: () => {
    return get().items.reduce((total, item) => total + item.quantity, 0);
  },

  getWhatsAppInquiryUrl: (singleProduct?: Product) => {
    const phone = NURSERY_CONTACT.whatsappNumber;

    if (singleProduct) {
      const message = `Hello ${NURSERY_CONTACT.name}! 🌿
I am inquiring about this item from your catalog:

• *${singleProduct.name}*
  SKU: ${singleProduct.sku}
  Price Guide: ${singleProduct.priceLabel}
  Category: ${singleProduct.subCategory}

Could you please confirm current availability, sizing options, and delivery or nursery pickup details? Thank you!`;

      return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    }

    const { items } = get();
    if (items.length === 0) {
      const generalMessage = `Hello ${NURSERY_CONTACT.name}! 🌿
I would like to inquire about your plant and pot catalog and schedule a nursery visit.`;
      return `https://wa.me/${phone}?text=${encodeURIComponent(generalMessage)}`;
    }

    const itemListText = items
      .map(
        (item, index) =>
          `${index + 1}. *${item.product.name}* (${item.product.sku}) — Qty: ${item.quantity} [${item.product.priceLabel}]`
      )
      .join("\n");

    const multiMessage = `Hello ${NURSERY_CONTACT.name}! 🌿
I have prepared an inquiry list from your online catalog:

${itemListText}

Total Items: ${get().getTotalItemsCount()}

Could you please share stock availability, total estimated pricing, and collection/delivery details? Thanks!`;

    return `https://wa.me/${phone}?text=${encodeURIComponent(multiMessage)}`;
  },
}));

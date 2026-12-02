import { Product } from './product';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartToastItem {
  id: number;
  product: Product;
  quantityAdded: number;
}

export interface CartContextType {
  items: CartItem[];
  addToCart: (
    product: Product,
    quantity?: number,
    options?: { openDrawer?: boolean; silent?: boolean }
  ) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  activeToast: CartToastItem | null;
  dismissToast: () => void;
}

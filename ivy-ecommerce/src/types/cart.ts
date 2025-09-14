export interface CartItem {
  id: string;
  name: string;
  price: number;
  imageURL: string;
  size: string;
  color: string;
  quantity: number;
  packDetails?: {
    design1: {
      name: string;
      description: string;
      imageURL: string;
    };
    design2: {
      name: string;
      description: string;
      imageURL: string;
    };
  };
}

export interface CartState {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string, size: string, color: string) => void;
  updateQuantity: (id: string, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
}

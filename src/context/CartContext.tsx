import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useReducer,
} from "react";
import { Product } from "../types";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartState {
  cartItems: CartItem[];
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQty: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CART_STORAGE_KEY = "databridge_cart_items";

const initialState: CartState = {
  cartItems: [],
};

type CartAction =
  | { type: "ADD_TO_CART"; payload: { product: Product; quantity?: number } }
  | { type: "REMOVE_FROM_CART"; payload: { productId: string } }
  | { type: "UPDATE_QTY"; payload: { productId: string; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "SET_CART"; payload: CartItem[] };

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "ADD_TO_CART": {
      const { product, quantity = 1 } = action.payload;
      const existingIndex = state.cartItems.findIndex(
        (item) => item.product.id === product.id,
      );

      if (existingIndex > -1) {
        const updatedItems = [...state.cartItems];
        const newQty = updatedItems[existingIndex].quantity + quantity;

        // Ensure we don't exceed available stock
        const maxQty = product.stock > 0 ? product.stock : 1;
        updatedItems[existingIndex] = {
          ...updatedItems[existingIndex],
          quantity: Math.min(newQty, maxQty),
        };
        return { ...state, cartItems: updatedItems };
      } else {
        return {
          ...state,
          cartItems: [
            ...state.cartItems,
            {
              product,
              quantity: Math.min(
                quantity,
                product.stock > 0 ? product.stock : 1,
              ),
            },
          ],
        };
      }
    }

    case "REMOVE_FROM_CART": {
      return {
        ...state,
        cartItems: state.cartItems.filter(
          (item) => item.product.id !== action.payload.productId,
        ),
      };
    }

    case "UPDATE_QTY": {
      const { productId, quantity } = action.payload;
      if (quantity <= 0) {
        return {
          ...state,
          cartItems: state.cartItems.filter(
            (item) => item.product.id !== productId,
          ),
        };
      }

      return {
        ...state,
        cartItems: state.cartItems.map((item) => {
          if (item.product.id === productId) {
            const maxQty = item.product.stock > 0 ? item.product.stock : 1;
            return {
              ...item,
              quantity: Math.min(quantity, maxQty),
            };
          }
          return item;
        }),
      };
    }

    case "CLEAR_CART": {
      return { ...state, cartItems: [] };
    }

    case "SET_CART": {
      return { ...state, cartItems: action.payload };
    }

    default:
      return state;
  }
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load from local storage
  useEffect(() => {
    try {
      if (typeof window !== "undefined") {
        const localData = localStorage.getItem(CART_STORAGE_KEY);
        if (localData) {
          dispatch({ type: "SET_CART", payload: JSON.parse(localData) });
        }
      }
    } catch (err) {
      console.error("Failed to load cart from localStorage:", err);
    }
  }, []);

  // Save to local storage on change
  useEffect(() => {
    try {
      if (typeof window !== "undefined") {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cartItems));
      }
    } catch (err) {
      console.error("Failed to save cart to localStorage:", err);
    }
  }, [state.cartItems]);

  const addToCart = (product: Product, quantity: number = 1) => {
    dispatch({ type: "ADD_TO_CART", payload: { product, quantity } });
  };

  const removeFromCart = (productId: string) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: { productId } });
  };

  const updateQty = (productId: string, quantity: number) => {
    dispatch({ type: "UPDATE_QTY", payload: { productId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  // Derive metrics
  const totalItems = state.cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );
  const totalPrice = state.cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cartItems: state.cartItems,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

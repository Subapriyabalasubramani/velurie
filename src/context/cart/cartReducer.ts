import type { CartState, CartAction } from "./types";

export const cartReducer = (state: CartState, action: CartAction): CartState => {
  console.log("Reducer received:", action.type);

  switch (action.type) {
    case "ADD": {
      const exists = state.items.find(i => i.product.id === action.payload.id);

      if (exists) {
        return {
          ...state,
          items: state.items.map(item =>
            item.product.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }

      return {
        ...state,
        items: [...state.items, { product: action.payload, quantity: 1 }]
      };
    }

    case "REMOVE":
      return {
        ...state,
        items: state.items.filter(item => item.product.id !== action.payload)
      };

    case "INCREASE":
      return {
        ...state,
        items: state.items.map(item =>
          item.product.id === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      };

    case "DECREASE":
      return {
        ...state,
        items: state.items
          .map(item =>
            item.product.id === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter(item => item.quantity > 0)
      };

    case "CLEAR":
      return { items: [] };

    default:
      return state;
  }
};

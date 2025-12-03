import { useReducer } from "react";
import type { ReactNode } from "react";
import { CartContext, initialState } from "./CartContext";
import {cartReducer} from "./cartReducer";

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  console.log("CartProvider state:");

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

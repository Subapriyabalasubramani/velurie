import { createContext } from "react";
import type { CartState, CartAction } from "./types";

export const initialState: CartState = {
  items: []
};

export const CartContext = createContext<{
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
}>({
  state: initialState,
  dispatch: () => {}
});

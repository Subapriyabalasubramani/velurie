import type { CartItem } from "../../context/cart/types";
import { useCart } from "../../context/cart/useCart";
import { Box, Btn, Value } from "./CartItem.styles";

const Quantity = ({ item }: { item: CartItem }) => {
  const { dispatch } = useCart();

  return (
    <Box>
      <Btn onClick={() => dispatch({ type: "DECREASE", payload: item.product.id })}>−</Btn>

      <Value>{item.quantity}</Value>

      <Btn onClick={() => dispatch({ type: "INCREASE", payload: item.product.id })}>+</Btn>
    </Box>
  );
};

export default Quantity;
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useCart } from "../context/cart/useCart";
import type { CartItem } from "../context/cart/types";

import {
  Wrapper,
  Box,
  Title,
  ItemCard,
  Button
} from "./OrderSuccessPage.styles";

const OrderSuccessPage = () => {
  const { dispatch } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const orderedItems: CartItem[] = location.state?.items || [];

  useEffect(() => {
    dispatch({ type: "CLEAR" });
  }, [dispatch]);

  return (
    <Wrapper>
      <Box>
        <Title>Order Placed Successfully</Title>

        {orderedItems.map((item: CartItem) => (
          <ItemCard key={item.product.id}>
            <img src={item.product.imageUrl} alt="" />
            <div>
              <p>{item.product.name}</p>
              <small>Qty: {item.quantity}</small>
            </div>
          </ItemCard>
        ))}

        <Button onClick={() => navigate("/")}>Continue Shopping</Button>
      </Box>
    </Wrapper>
  );
};

export default OrderSuccessPage;

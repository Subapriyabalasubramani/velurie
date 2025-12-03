import { useCart } from "../context/cart/useCart";
import {
  Wrapper,
  Container,
  Left,
  Right,
  Title,
  EmptyState,
} from "./CartPage.styles";

import CartItem from "../components/cart/CartItem";
import PriceSummary from "../components/cart/PriceSummary";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const { state } = useCart();
  const items = state.items;
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <Wrapper>
        <EmptyState>
          <h2>Oops!</h2>
          <p>Your cart is empty</p>
          <button onClick={() => navigate("/")}>Shop Now</button>
        </EmptyState>
      </Wrapper>
    );
  }

  return (
    <Wrapper>
      <Container>
        <Left>
          <Title>
            My Bag ({items.length} item{items.length !== 1 ? "s" : ""})
          </Title>

          {items.map((cartItem) => (
            <CartItem key={cartItem.product.id} item={cartItem} />
          ))}
        </Left>

        <Right>
          <PriceSummary />
        </Right>
      </Container>
    </Wrapper>
  );
};

export default CartPage;

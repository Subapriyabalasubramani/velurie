import { useCart } from "../../context/cart/useCart";
import { useAuth } from "../../context/auth/useAuth";
import { useNavigate } from "react-router-dom";

import {
  PriceBox,
  PriceTitle,
  Row,
  Total,
  CheckoutBtn
} from "./CartItem.styles";

const PriceSummary = () => {
  const { state: cartState } = useCart();
  const { state: authState } = useAuth();
  const navigate = useNavigate();

  const subtotal = cartState.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    if (!authState.isAuthenticated) {
      navigate("/signup"); // redirect to signup
      return;
    }

    navigate("/checkout"); // go to checkout page
  };

  return (
    <PriceBox>
      <PriceTitle>Price Details</PriceTitle>

      <Row>
        <label>Subtotal</label>
        <span>€{subtotal.toFixed(2)}</span>
      </Row>

      <Row>
        <label>Discount</label>
        <span>€0.00</span>
      </Row>

      <Total>
        <label>Total</label>
        <span>€{subtotal.toFixed(2)}</span>
      </Total>

      <CheckoutBtn onClick={handleCheckout}>Checkout</CheckoutBtn>
    </PriceBox>
  );
};

export default PriceSummary;

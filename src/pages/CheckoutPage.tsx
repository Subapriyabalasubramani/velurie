import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useCart } from "../context/cart/useCart";
import {
  Wrapper,
  Box,
  Title,
  Input,
  Label,
  Button,
  BackButton,
  PaymentNote,
} from "./CheckoutPage.styles";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { state } = useCart();
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const handlePlaceOrder = () => {
    if (!phone || !address) return alert("Please fill all details.");

    navigate("/order-success", { state: { items: state.items } });
  };

  return (
    <Wrapper>
      <Box>
        {/* BACK ICON */}
        <BackButton onClick={() => navigate(-1)}>
          <ArrowLeft size={20} />
          Back
        </BackButton>

        <Title>Delivery Details</Title>

        <Label>Phone Number</Label>
        <Input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Enter phone number"
        />

        <Label>Address</Label>
        <Input
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter full address"
        />

        <PaymentNote>
          Payment Method: <strong>Cash on Delivery (Delivery in 5 days)</strong>
        </PaymentNote>

        <Button onClick={handlePlaceOrder}>Place Order</Button>
      </Box>
    </Wrapper>
  );
};

export default CheckoutPage;

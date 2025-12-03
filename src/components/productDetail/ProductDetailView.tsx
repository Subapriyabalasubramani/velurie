import { useNavigate } from "react-router-dom";
import type { Product } from "../../types/products";
import {
  Wrapper,
  ImageBox,
  Info,
  Brand,
  Title,
  PriceBox,
  OldPrice,
  Rating,
  Description,
  DetailsList,
  AddBtn,
  QuantityBox,
  QtyBtn,
  QtyValue,
  GoCartBtn
} from "./ProductDetailView.styles";

import { useCart } from "../../context/cart/useCart";

interface Props {
  product: Product;
}

const ProductDetailView = ({ product }: Props) => {
  const { state, dispatch } = useCart();
  const navigate = useNavigate();
  const cartItem = state.items.find((i) => i.product.id === product.id);

  const handleAddToCart = () => {
    dispatch({ type: "ADD", payload: product });
  };
  const goToCart = () => navigate("/cart");


  return (
    <Wrapper>
      <ImageBox>
        <img src={product.imageUrl} alt={product.name} />
      </ImageBox>

      <Info>
        <Brand>{product.brand}</Brand>
        <Title>{product.name}</Title>

        <PriceBox>
          €{product.price.toFixed(2)}
          {product.mrp && <OldPrice>€{product.mrp.toFixed(2)}</OldPrice>}
        </PriceBox>

        <Rating>{product.rating}</Rating>

        <Description>{product.description}</Description>

        <DetailsList>
          {product.details?.map((d, idx) => (
            <li key={idx}>{d}</li>
          ))}
        </DetailsList>

        {cartItem ? (
          <QuantityBox>
            <QtyBtn
              onClick={() =>
                dispatch({ type: "DECREASE", payload: product.id })
              }
            >
              -
            </QtyBtn>

            <QtyValue>{cartItem.quantity}</QtyValue>

            <QtyBtn
              onClick={() =>
                dispatch({ type: "INCREASE", payload: product.id })
              }
            >
              +
            </QtyBtn>
            <GoCartBtn onClick={goToCart}>Go to Cart</GoCartBtn>
          </QuantityBox>
        ) : (
            <AddBtn onClick={handleAddToCart}>Add to Cart</AddBtn>
        )}
      </Info>
    </Wrapper>
  );
};

export default ProductDetailView;

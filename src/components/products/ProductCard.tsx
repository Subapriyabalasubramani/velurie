import type { Product } from "../../types/products";
import {
  Card,
  ImageWrapper,
  Info,
  Title,
  Brand,
  Price,
  OldPrice,
  Rating
} from "./ProductCard.styles";
import { useNavigate } from "react-router-dom";

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  const navigate = useNavigate();

  const goToDetail = () => {
    navigate(`/products/${product.id}`);
  };

  return (
    <Card onClick={goToDetail}>
      <ImageWrapper>
        <img src={product.imageUrl} alt={product.name} />
      </ImageWrapper>

      <Info>
        <Title>{product.name}</Title>
        <Brand>{product.brand}</Brand>

        <Price>
          €{product.price.toFixed(2)}
          {product.mrp && <OldPrice>€{product.mrp.toFixed(2)}</OldPrice>}
        </Price>

        {product.rating && <Rating>⭐ {product.rating}</Rating>}
      </Info>
    </Card>
  );
};

export default ProductCard;

import type { CartItem as TCartItem } from "../../context/cart/types";
import Quantity from "./Quantity";
import { useCart } from "../../context/cart/useCart";
import {
    ItemCard,
    Image,
    Info,
    Brand,
    Title,
    Price,
    Remove
} from "./CartItem.styles";

interface Props {
  item: TCartItem;
}

const CartItem = ({ item }: Props) => {
  const { dispatch } = useCart();

  const removeItem = () => {
    dispatch({ type: "REMOVE", payload: item.product.id });
  };

  return (
    <ItemCard>
      <Image>
        <img src={item.product.imageUrl} alt={item.product.name} />
      </Image>

      <Info>
        <Brand>{item.product.brand}</Brand>
        <Title>{item.product.name}</Title>

        <Price>
          €{item.product.price.toFixed(2)}
        </Price>

        <Quantity item={item} />
      </Info>

      <Remove onClick={removeItem}>✕</Remove>
    </ItemCard>
  );
};

export default CartItem;
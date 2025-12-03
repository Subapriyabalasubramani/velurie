import type { Product } from "../../types/products";
import ProductCard from "./ProductCard";
import { Wrapper,Grid } from "./ProductCard.styles";

interface Props {
  products: Product[];
}

const ProductGrid = ({ products }: Props) => {
  return (
    <Wrapper>
      <Grid>
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </Grid>
    </Wrapper>
  );
};

export default ProductGrid;

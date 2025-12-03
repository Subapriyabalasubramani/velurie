import { useParams } from "react-router-dom";
import { useProducts } from "../../hooks/useProducts";
import ProductCard from "../products/ProductCard";
import {
  PageWrapper,
  PageTitle,
  ProductGrid,
  EmptyMessage,
} from "./CategoryPage.styles";
import { useSearch } from "../../context/search/useSearch";
import Loader from "../common/Loader";

const CategoryPage = () => {
  const { categoryId } = useParams();
  const { products, loading } = useProducts();

  const { state } = useSearch();

  const filtered = products
    .filter((p) => p.category === categoryId)
    .filter(
      (p) =>
        p.name.toLowerCase().includes(state.query.toLowerCase()) ||
        p.brand.toLowerCase().includes(state.query.toLowerCase())
    );
  
  if(loading) return <Loader/>;

  return (
    <PageWrapper>
      <PageTitle>{categoryId?.replace("-", " ").toUpperCase()}</PageTitle>

      {filtered.length === 0 ? (
        <EmptyMessage>No products found in this category.</EmptyMessage>
      ) : (
        <ProductGrid>
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ProductGrid>
      )}
    </PageWrapper>
  );
};

export default CategoryPage;

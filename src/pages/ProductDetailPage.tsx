import { useParams } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import ProductDetailView from "../components/productDetail/ProductDetailView";

const ProductDetailPage = () => {
  const { id } = useParams();
  const {products} = useProducts();

  const product = products.find((p) => p.id === id);

  if (!product) return <h2>Loading...</h2>;

  return <ProductDetailView product={product} />;
};

export default ProductDetailPage;

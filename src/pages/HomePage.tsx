import { useProducts } from "../hooks/useProducts";
import ProductGrid from "../components/products/ProductsGrid";
import { useSearch } from "../context/search/useSearch";
import Loader from "../components/common/Loader";
import Banner from "../components/home/Banner";

const HomePage = () => {
  const { products, loading } = useProducts();
  const { state } = useSearch();

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(state.query.toLowerCase()) ||
      p.brand.toLowerCase().includes(state.query.toLowerCase()) ||
      (p.tags &&
        p.tags.some((t) => t.toLowerCase().includes(state.query.toLowerCase())))
  );

  const featured = filtered.slice(0, 12);

  if (loading) return <Loader />;

  return (
    <>
      <Banner />
      <h2>On Our Radar</h2>
      <ProductGrid products={featured} />
    </>
  );
};

export default HomePage;

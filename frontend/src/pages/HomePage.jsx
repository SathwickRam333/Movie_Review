import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useProductStore } from "../store/product";
import ProductCard from "../components/ProductCard";

const HomePage = () => {
  const { fetchProducts, products } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div className="container py-4">
      <h2 className="text-center fw-bold text-primary mb-4">
        Current Products 🚀
      </h2>

      <div className="row g-4">
        {products.map((product) => (
          <div key={product._id} className="col-md-4">
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {products.length === 0 && (
        <div className="text-center mt-5">
          <h5 className="text-muted">
            No products found 😢{" "}
            <Link to="/create" className="text-primary text-decoration-underline">
              Create a product
            </Link>
          </h5>
        </div>
      )}
    </div>
  );
};

export default HomePage;

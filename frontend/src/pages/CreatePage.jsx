import { useState } from "react";
import { useProductStore } from "../store/product";

const CreatePage = () => {
  const [newProduct, setNewProduct] = useState({ name: "", price: "", image: "" });
  const { createProduct } = useProductStore();

  const handleAddProduct = async () => {
    const { success, message } = await createProduct(newProduct);
    alert(message);
    if (success) setNewProduct({ name: "", price: "", image: "" });
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center fw-bold mb-4">Create New Product</h2>

      <div className="card p-4 shadow-sm">
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Product Name"
            value={newProduct.name}
            onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <input
            type="number"
            className="form-control"
            placeholder="Price"
            value={newProduct.price}
            onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Image URL"
            value={newProduct.image}
            onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
          />
        </div>

        <button className="btn btn-primary w-100" onClick={handleAddProduct}>
          Add Product
        </button>
      </div>
    </div>
  );
};

export default CreatePage;

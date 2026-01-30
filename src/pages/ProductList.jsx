import { useState } from "react";
import products from "../data/products.json";
import "./ProductList.css";

export default function ProductList({ cart, setCart }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...new Set(products.map(p => p.category))];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(p => p.category === selectedCategory);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div className="container py-4 text-center">
      <h2 className="mb-4 fw-bold">✨ Our Fashion Collection</h2>

      <div className="category-filter mb-4">
        {categories.map(category => (
          <button
            key={category}
            className={`btn me-2 mb-2 ${
              selectedCategory === category
                ? "btn-danger"
                : "btn-outline-danger"
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="row g-4 justify-content-center">
        {filteredProducts.map(product => (
          <div
            className="col-10 col-sm-6 col-md-4 col-lg-3"
            key={product.id}
          >
            <div className="card fashion-card h-100">
              <img
                src={product.image}
                className="card-img-top"
                alt={product.title}
              />
              <div className="card-body text-center">
                <h6>{product.title}</h6>
                <p className="price">₹{product.price}</p>
                <button
                  className="btn btn-dark w-100"
                  onClick={() => addToCart(product)}
                >
                  <i className="bi bi-cart-plus"></i> Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

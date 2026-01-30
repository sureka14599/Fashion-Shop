import { useState } from "react";
import ProductList from "./pages/ProductList";
import Cart from "./pages/cart.jsx";

export default function App() {
  const [page, setPage] = useState("products");
  const [cart, setCart] = useState([]);

  return (
    <div className="app-wrapper">
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-danger px-3 rounded">
        <span className="navbar-brand fw-bold">FASHION SHOP</span>

        <div className="ms-auto d-flex gap-3">
          <button className="btn btn-light" onClick={() => setPage("products")}>
            Products
          </button>
          <button className="btn btn-light" onClick={() => setPage("cart")}>
            <i className="bi bi-cart-fill"></i> Cart ({cart.length})
          </button>
        </div>
      </nav>

      {page === "products" && (
        <ProductList cart={cart} setCart={setCart} />
      )}
      {page === "cart" && <Cart cart={cart} setCart={setCart} />}
    </div>
  );
}

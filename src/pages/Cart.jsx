import "./Cart.css";

export default function Cart({ cart, setCart }) {
  const removeItem = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="container py-4" style={{ maxWidth: "700px" }}>
      <h2 className="text-center mb-4">🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <p className="text-center">Your cart is empty</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div className="cart-item" key={index}>
              <span>{item.title}</span>
              <span>₹{item.price}</span>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => removeItem(index)}
              >
                Remove
              </button>
            </div>
          ))}

          <h4 className="text-end mt-3">
            Total: <span className="text-danger">₹{total}</span>
          </h4>
        </>
      )}
    </div>
  );
}

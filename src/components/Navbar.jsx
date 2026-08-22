import { useSelector } from "react-redux";

function Navbar() {
  const cartItems = useSelector((state) => state.cart.items);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="navbar">
      <div className="logo">
        🌱 Paradise Nursery
      </div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#plants">Plants</a>
        <a href="#about">About Us</a>
        <a href="#cart" className="cart-link">
          🛒 Cart ({cartCount})
        </a>
      </div>
    </nav>
  );
}

export default Navbar;

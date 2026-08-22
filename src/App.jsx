import { useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import CartItem from "./components/CartItem";
import AboutUs from "./components/AboutUs";

function App() {
  const cartItems = useSelector((state) => state.cart.items);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <>
      <Navbar cartCount={cartCount} />

      <main>
        <section id="home" className="hero-section">
          <div className="hero-content">
            <h1>Welcome To Paradise Nursery 🌿</h1>

            <p>Where Green Meets Serenity</p>

            <p>
              Discover beautiful indoor, aromatic, and succulent
              plants for your home and workspace.
            </p>

            <a href="#plants" className="shop-button">
              Get Started
            </a>
          </div>
        </section>

        <ProductList />

        <CartItem />

        <AboutUs />
      </main>
    </>
  );
}

export default App;

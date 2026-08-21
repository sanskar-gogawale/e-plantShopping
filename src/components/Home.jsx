import plants from "../data/plants";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/CartSlice";

function Home() {
  const dispatch = useDispatch();

  return (
    <main>
      <section id="home" className="hero-section">
        <div className="hero-content">
          <h1>Bring Nature Into Your Home 🌿</h1>

          <p>
            Discover beautiful indoor, aromatic, and succulent plants
            for your home and workspace.
          </p>

          <a href="#plants" className="shop-button">
            Shop Now
          </a>
        </div>
      </section>

      <section id="plants" className="plants-section">
        <h2>Our Plants</h2>

        <div className="plant-grid">
          {plants.map((plant) => (
            <div className="plant-card" key={plant.id}>
              <img
                src={plant.image}
                alt={plant.name}
              />

              <h3>{plant.name}</h3>

              <p>{plant.category}</p>

              <strong>${plant.price.toFixed(2)}</strong>

              <button
                onClick={() => dispatch(addToCart(plant))}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="about-section">
        <h2>About Us</h2>

        <p>
          e-PlantShopping makes it easy to discover and shop for
          beautiful plants online. Whether you love indoor plants,
          aromatic herbs, or succulents, we have something for every
          plant lover.
        </p>
      </section>
    </main>
  );
}

export default Home;

import plants from "../data/plants";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/CartSlice";

function ProductList() {
  const dispatch = useDispatch();

  const categories = [
    "Indoor Plants",
    "Aromatic Plants",
    "Succulent Plants",
  ];

  return (
    <section id="plants" className="plants-section">
      <h2>Our Plants</h2>

      {categories.map((category) => (
        <div key={category}>
          <h3 className="category-title">{category}</h3>

          <div className="plant-grid">
            {plants
              .filter((plant) => plant.category === category)
              .map((plant) => (
                <div className="plant-card" key={plant.id}>
                  <img src={plant.image} alt={plant.name} />

                  <h3>{plant.name}</h3>

                  <p>{plant.description}</p>

                  <strong>${plant.price.toFixed(2)}</strong>

                  <button
                    onClick={() => dispatch(addToCart(plant))}
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export default ProductList;

import plants from "../data/plants";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/CartSlice";

function ProductList() {
  const dispatch = useDispatch();

  return (
    <section id="plants" className="plants-section">
      <h2>Our Plants</h2>

      <div className="plant-grid">
        {plants.map((plant) => (
          <div className="plant-card" key={plant.id}>
            <img src={plant.image} alt={plant.name} />

            <h3>{plant.name}</h3>

            <p>{plant.category}</p>

            <strong>${plant.price.toFixed(2)}</strong>

            <button onClick={() => dispatch(addToCart(plant))}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductList;

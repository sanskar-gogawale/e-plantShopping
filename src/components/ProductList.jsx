import { useDispatch, useSelector } from "react-redux";
import plants from "../data/plants";
import {
  addItem,
  removeItem,
} from "../redux/CartSlice";

function ProductList() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const categories = [
    "Indoor Plants",
    "Aromatic Plants",
    "Succulent Plants",
  ];

  const isInCart = (plantId) => {
    return cartItems.some(
      (item) => item.id === plantId
    );
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const handleRemoveFromCart = (plantId) => {
    dispatch(removeItem(plantId));
  };

  return (
    <section
      id="plants"
      className="plants-section"
    >
      <h2>Our Plants</h2>

      {categories.map((category) => {
        const categoryPlants = plants.filter(
          (plant) => plant.category === category
        );

        return (
          <div
            className="category-section"
            key={category}
          >
            <h3 className="category-name">
              {category}
            </h3>

            <div className="plant-grid">
              {categoryPlants.map((plant) => {
                const added = isInCart(plant.id);

                return (
                  <div
                    className="plant-card"
                    key={plant.id}
                  >
                    <img
                      src={plant.image}
                      alt={plant.name}
                    />

                    <h3>{plant.name}</h3>

                    <p>
                      {plant.description}
                    </p>

                    <strong>
                      ${plant.price.toFixed(2)}
                    </strong>

                    <button
                      className={
                        added
                          ? "product-button disabled"
                          : "product-button"
                      }
                      disabled={added}
                      onClick={() =>
                        handleAddToCart(plant)
                      }
                    >
                      {added
                        ? "Added to Cart"
                        : "Add to Cart"}
                    </button>

                    {added && (
                      <button
                        className="remove-cart-button"
                        onClick={() =>
                          handleRemoveFromCart(
                            plant.id
                          )
                        }
                      >
                        Remove from Cart
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </section>
  );
}

export default ProductList;

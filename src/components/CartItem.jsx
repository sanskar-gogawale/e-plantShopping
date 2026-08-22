import { useDispatch, useSelector } from "react-redux";
import {
  updateQuantity,
  removeItem,
} from "../redux/CartSlice";

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const total = cartItems.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  const handleIncrease = (item) => {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: item.quantity + 1,
      })
    );
  };

  const handleDecrease = (item) => {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: item.quantity - 1,
      })
    );
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.id));
  };

  if (cartItems.length === 0) {
    return (
      <section className="cart-section">
        <h2>Shopping Cart</h2>

        <p>Your cart is empty.</p>

        <button
          className="get-started-button"
          onClick={onContinueShopping}
        >
          Continue Shopping
        </button>
      </section>
    );
  }

  return (
    <section className="cart-section">
      <h2>Shopping Cart</h2>

      <div className="cart-container">
        {cartItems.map((item) => (
          <div
            className="cart-item"
            key={item.id}
          >
            <img
              className="cart-item-image"
              src={item.image}
              alt={item.name}
            />

            <div className="cart-item-details">
              <h3>{item.name}</h3>

              <p>
                Price: ${item.price.toFixed(2)}
              </p>

              <div className="cart-item-quantity">
                <button
                  onClick={() =>
                    handleDecrease(item)
                  }
                >
                  -
                </button>

                <span>
                  {item.quantity}
                </span>

                <button
                  onClick={() =>
                    handleIncrease(item)
                  }
                >
                  +
                </button>
              </div>

              <p>
                Subtotal: $
                {(
                  item.price *
                  item.quantity
                ).toFixed(2)}
              </p>

              <button
                className="cart-item-delete"
                onClick={() =>
                  handleRemove(item)
                }
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        <h2 className="total_cart_amount">
          Total Cart Amount: $
          {total.toFixed(2)}
        </h2>

        <div className="continue_shopping_btn">
          <button
            className="get-started-button"
            onClick={onContinueShopping}
          >
            Continue Shopping
          </button>

          <button
            className="get-started-button"
            onClick={() =>
              alert(
                "Checkout functionality coming soon!"
              )
            }
          >
            Checkout
          </button>
        </div>
      </div>
    </section>
  );
}

export default CartItem;

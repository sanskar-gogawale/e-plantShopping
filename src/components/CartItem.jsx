import { useSelector, useDispatch } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../redux/CartSlice";

function CartItem() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <section id="cart" className="cart-section">
        <h2>Your Cart</h2>
        <p>Your cart is empty.</p>
        <a href="#plants" className="shop-button">
          Continue Shopping
        </a>
      </section>
    );
  }

  return (
    <section id="cart" className="cart-section">
      <h2>Your Shopping Cart</h2>

      {cartItems.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.name} />

          <div>
            <h3>{item.name}</h3>
            <p>Unit Price: ${item.price.toFixed(2)}</p>

            <button
              onClick={() => dispatch(decreaseQuantity(item.id))}
            >
              -
            </button>

            <span> {item.quantity} </span>

            <button
              onClick={() => dispatch(increaseQuantity(item.id))}
            >
              +
            </button>

            <p>
              Subtotal: $
              {(item.price * item.quantity).toFixed(2)}
            </p>

            <button
              onClick={() => dispatch(removeFromCart(item.id))}
            >
              Delete
            </button>
          </div>
        </div>
      ))}

      <h2>Total: ${total.toFixed(2)}</h2>

      <a href="#plants" className="shop-button">
        Continue Shopping
      </a>

      <button
        className="checkout-button"
        onClick={() => alert("Checkout functionality coming soon!")}
      >
        Checkout
      </button>
    </section>
  );
}

export default CartItem;

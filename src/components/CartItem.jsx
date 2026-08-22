import { useDispatch } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../redux/CartSlice";

function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="cart-item">
      <h3>{item.name}</h3>
      <p>${item.price.toFixed(2)}</p>

      <button onClick={() => dispatch(decreaseQuantity(item.id))}>
        -
      </button>

      <span> {item.quantity} </span>

      <button onClick={() => dispatch(increaseQuantity(item.id))}>
        +
      </button>

      <button onClick={() => dispatch(removeFromCart(item.id))}>
        Remove
      </button>
    </div>
  );
}

export default CartItem;

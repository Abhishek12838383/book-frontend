import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, clearCart } from "../slice/CartSlice";

const Cart = () => {
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const totalPrice = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-600">Your cart is empty.</p>
      ) : (
        <div className="bg-white shadow-md rounded-2xl p-6">
          <ul className="space-y-4">
            {cart.map((book, index) => (
              <li
                key={index}
                className="flex justify-between items-center border-b pb-3"
              >
                <div>
                  <h2 className="text-lg font-semibold">{book.title}</h2>
                  <p className="text-gray-500">₹{book.price}</p>
                </div>
                <button
                  onClick={() => dispatch(removeFromCart(book._id))}
                  className="text-red-500 hover:text-red-700"
                >
                  ❌ Remove
                </button>
              </li>
            ))}
          </ul>

          {/* Total Price */}
          <div className="mt-6 flex justify-between items-center">
            <h2 className="text-xl font-bold">Total: ₹{totalPrice}</h2>
            <button
              onClick={() => dispatch(clearCart())}
              className="px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition"
            >
              Clear Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;

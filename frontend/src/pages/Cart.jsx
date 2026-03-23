import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cartItems, removeFromCart, updateQty, cartTotal, clearCart } = useContext(CartContext);

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Your Cart is Empty</h2>
          <Link to="/products" className="text-black underline">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>
        
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          {cartItems.map(item => (
            <div key={item._id} className="flex items-center gap-4 border-b py-4 last:border-b-0">
              <img 
                src={item.image || 'https://via.placeholder.com/100'} 
                alt={item.name}
                className="w-24 h-24 object-cover rounded"
              />
              <div className="flex-1">
                <h3 className="font-bold text-lg">{item.name}</h3>
                <p className="text-gray-600">${item.price}</p>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => updateQty(item._id, item.qty - 1)}
                  className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300"
                >
                  -
                </button>
                <span className="w-8 text-center">{item.qty}</span>
                <button 
                  onClick={() => updateQty(item._id, item.qty + 1)}
                  className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300"
                >
                  +
                </button>
              </div>
              <div className="text-right">
                <p className="font-bold">${(item.price * item.qty).toFixed(2)}</p>
                <button 
                  onClick={() => removeFromCart(item._id)}
                  className="text-red-600 text-sm hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between mb-2">
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between mb-4">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="flex justify-between mb-6 text-xl font-bold">
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className="flex gap-4">
            <Link to="/checkout" className="flex-1 bg-black text-white text-center py-3 rounded-lg hover:bg-gray-800">
              Proceed to Checkout
            </Link>
            <button 
              onClick={clearCart}
              className="px-6 py-3 border border-red-500 text-red-500 rounded-lg hover:bg-red-50"
            >
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

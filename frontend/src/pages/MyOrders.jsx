import { useState, useEffect, useContext } from 'react';
import { orderAPI } from '../api';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]);

  const fetchOrders = async () => {
    try {
      const { data } = await orderAPI.getMyOrders();
      setOrders(data.orders);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'Pending': 'bg-yellow-100 text-yellow-800',
      'Confirmed': 'bg-blue-100 text-blue-800',
      'Shipped': 'bg-purple-100 text-purple-800',
      'Out for Delivery': 'bg-orange-100 text-orange-800',
      'Delivered': 'bg-green-100 text-green-800',
      'Cancelled': 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl mb-4">Please login to view your orders</p>
          <Link to="/auth" className="text-black underline">Login</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">My Orders</h1>

        {orders.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-600 mb-4">You haven't placed any orders yet</p>
            <Link to="/products" className="text-black underline">Start Shopping</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => (
              <div key={order._id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="bg-gray-50 p-4 flex flex-wrap justify-between items-center gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Order ID: <span className="font-mono">{order._id}</span></p>
                    <p className="text-sm text-gray-600">Order Date: {formatDate(order.createdAt)}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.orderStatus)}`}>
                      {order.orderStatus}
                    </span>
                    <span className="text-xl font-bold">${order.totalAmount.toFixed(2)}</span>
                  </div>
                </div>
                
                <div className="p-4">
                  <div className="space-y-3">
                    {order.products.map((item, index) => (
                      <div key={index} className="flex items-center gap-4">
                        <img 
                          src={item.image || 'https://via.placeholder.com/80'} 
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold">{item.name}</h3>
                          <p className="text-gray-600">Qty: {item.quantity} × ${item.price}</p>
                        </div>
                        <p className="font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                  
                  <button 
                    onClick={() => setSelectedOrder(order)}
                    className="mt-4 text-black underline text-sm"
                  >
                    View Shipping Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {selectedOrder && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={() => setSelectedOrder(null)}>
            <div className="bg-white rounded-lg max-w-md w-full p-6" onClick={e => e.stopPropagation()}>
              <button 
                onClick={() => setSelectedOrder(null)}
                className="float-right text-gray-500 hover:text-black text-2xl"
              >
                &times;
              </button>
              <h2 className="text-xl font-bold mb-4">Shipping Details</h2>
              <div className="space-y-2">
                <p><span className="font-semibold">Name:</span> {selectedOrder.shippingDetails.fullName}</p>
                <p><span className="font-semibold">Phone:</span> {selectedOrder.shippingDetails.phone}</p>
                <p><span className="font-semibold">Address:</span> {selectedOrder.shippingDetails.address}</p>
                <p><span className="font-semibold">City:</span> {selectedOrder.shippingDetails.city}</p>
                <p><span className="font-semibold">State:</span> {selectedOrder.shippingDetails.state}</p>
                <p><span className="font-semibold">Pincode:</span> {selectedOrder.shippingDetails.pincode}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;

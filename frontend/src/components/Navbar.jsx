import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cartCount } = useContext(CartContext);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-black text-white sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold">WatchStore</Link>

          <div className="hidden md:flex items-center gap-6">
            <Link to="/products" className="hover:text-gray-300">Products</Link>
            
            {user ? (
              <>
                {user.role === 'admin' && (
                  <Link to="/admin" className="hover:text-gray-300">Admin</Link>
                )}
                <Link to="/my-orders" className="hover:text-gray-300">My Orders</Link>
                <Link to="/cart" className="hover:text-gray-300 relative">
                  Cart
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Link>
                <div className="flex items-center gap-4">
                  <span className="text-gray-300">{user.name}</span>
                  <button 
                    onClick={handleLogout}
                    className="bg-gray-800 px-4 py-2 rounded hover:bg-gray-700"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <Link 
                to="/auth" 
                className="bg-white text-black px-4 py-2 rounded hover:bg-gray-200"
              >
                Login / Sign Up
              </Link>
            )}
          </div>

          <button 
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden pb-4">
            <Link to="/products" className="block py-2 hover:text-gray-300">Products</Link>
            {user ? (
              <>
                {user.role === 'admin' && (
                  <Link to="/admin" className="block py-2 hover:text-gray-300">Admin</Link>
                )}
                <Link to="/my-orders" className="block py-2 hover:text-gray-300">My Orders</Link>
                <Link to="/cart" className="block py-2 hover:text-gray-300">Cart ({cartCount})</Link>
                <button onClick={handleLogout} className="block py-2 text-left hover:text-gray-300">
                  Logout ({user.name})
                </button>
              </>
            ) : (
              <Link to="/auth" className="block py-2 hover:text-gray-300">Login / Sign Up</Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

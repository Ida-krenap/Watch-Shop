import { useState, useEffect, useContext } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productAPI } from '../api';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const searchParam = searchParams.get('search');
    if (searchParam) {
      setSearch(searchParam);
    }
  }, [searchParams]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await productAPI.getAll();
      setProducts(data.products);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = 
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      (p.category && p.category.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (product) => {
    addToCart(product);
    alert('Added to cart!');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">Our Watch Collection</h1>
        
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-2 mb-4">
            {['all', 'men', 'women', 'smartwatch'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  selectedCategory === cat 
                    ? 'bg-black text-white' 
                    : 'bg-white text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat === 'all' ? 'All' : cat === 'smartwatch' ? 'Smart Watch' : cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-4">
            <input
              type="text"
              placeholder="Search watches..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                if (e.target.value) {
                  setSearchParams({ search: e.target.value });
                } else {
                  setSearchParams({});
                }
              }}
              className="w-full max-w-md px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
            {search && (
              <button
                onClick={() => {
                  setSearch('');
                  setSearchParams({});
                }}
                className="text-gray-500 hover:text-black text-sm"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div key={product._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
              <div 
                className="h-64 overflow-hidden cursor-pointer"
                onClick={() => setSelectedProduct(product)}
              >
                <img 
                  src={product.image || 'https://via.placeholder.com/300'} 
                  alt={product.name} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
              </div>
              <div className="p-4">
                <span className="inline-block bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-full mb-2 capitalize">
                  {product.category || 'men'}
                </span>
                <h3 
                  className="font-bold text-lg cursor-pointer hover:text-gray-600"
                  onClick={() => setSelectedProduct(product)}
                >
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm mt-1 line-clamp-2">{product.description}</p>
                <div className="flex justify-between items-center mt-3">
                  <span className="text-xl font-bold">${product.price}</span>
                  <span className="text-sm text-gray-500">Stock: {product.stock}</span>
                </div>
                <button
                  onClick={() => handleAddToCart(product)}
                  disabled={product.stock === 0}
                  className="w-full mt-4 bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition disabled:bg-gray-400"
                >
                  {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="text-center text-gray-500 mt-8">No products found</p>
        )}

        {selectedProduct && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={() => setSelectedProduct(null)}>
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className="p-6">
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="float-right text-gray-500 hover:text-black text-2xl"
                >
                  &times;
                </button>
                <img 
                  src={selectedProduct.image || 'https://via.placeholder.com/400'} 
                  alt={selectedProduct.name}
                  className="w-full h-80 object-cover rounded-lg mb-4"
                />
                <h2 className="text-2xl font-bold mb-2">{selectedProduct.name}</h2>
                <span className="inline-block bg-gray-200 text-gray-700 text-sm px-3 py-1 rounded-full capitalize mb-3">
                  {selectedProduct.category || 'men'}
                </span>
                <p className="text-gray-600 mb-4">{selectedProduct.description}</p>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-2xl font-bold">${selectedProduct.price}</span>
                    <p className="text-gray-500">In Stock: {selectedProduct.stock}</p>
                  </div>
                  <button
                    onClick={() => {
                      handleAddToCart(selectedProduct);
                      setSelectedProduct(null);
                    }}
                    disabled={selectedProduct.stock === 0}
                    className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition disabled:bg-gray-400"
                  >
                    {selectedProduct.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;

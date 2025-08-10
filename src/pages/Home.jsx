import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('https://fakestoreapi.com/products?limit=4');
        setProducts(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Failed to load products. Please try again later.');
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-blue-900 text-white py-20">
        <div className="container mx-auto px-4 flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-yellow-300">
            Welcome to Our E-Commerce Store
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl">
            Discover the best products at unbeatable prices. Shop now and enjoy exclusive deals!
          </p>
          <Link
            to="/products"
            className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-medium px-6 py-3 rounded-full text-lg transition-colors duration-300"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Featured Products</h2>
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <p className="text-lg font-medium text-gray-700">Loading products...</p>
          </div>
        ) : error ? (
          <div className="flex justify-center items-center h-64">
            <p className="text-lg font-medium text-red-600">{error}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-full h-48">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-contain bg-gray-100"
                    onError={(e) => (e.target.src = 'https://via.placeholder.com/150?text=Image+Not+Found')}
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                    {product.title}
                  </h3>
                  <p className="text-gray-600">${product.price.toFixed(2)}</p>
                  <Link
                    to={`/products/${product.id}`}
                    className="mt-4 inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-200 mb-4">© 2025 E-Commerce Store. All rights reserved.</p>
          <div className="flex justify-center space-x-6">
            <Link to="/about" className="text-gray-200 hover:text-yellow-300 transition-colors duration-300">
              About Us
            </Link>
            <Link to="/contact" className="text-gray-200 hover:text-yellow-300 transition-colors duration-300">
              Contact
            </Link>
            <Link to="/products" className="text-gray-200 hover:text-yellow-300 transition-colors duration-300">
              Products
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
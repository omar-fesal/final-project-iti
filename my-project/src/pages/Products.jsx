import { useState, useEffect } from "react";
import axios from "axios";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products") // كل المنتجات
      .then((response) => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
        setLoading(false);
      });
  }, []);

  if (loading)
    return <div className="container mx-auto p-4 text-center text-lg">Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white border rounded-2xl shadow-lg p-4 flex flex-col hover:shadow-xl transition-transform duration-300 hover:-translate-y-2"
          >
            <div className="w-full h-56 flex justify-center items-center bg-gray-50 rounded-lg overflow-hidden">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-contain p-4"
              />
            </div>
            <h2 className="text-lg font-semibold mt-4 line-clamp-2">{product.title}</h2>
            <p className="text-gray-600 text-sm mt-2 line-clamp-3">{product.description}</p>
            <div className="mt-auto flex justify-between items-center pt-4">
              <span className="text-xl font-bold text-green-600">${product.price}</span>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;

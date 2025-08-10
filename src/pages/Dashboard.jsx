import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

function Dashboard() {
  const { user } = useContext(AuthContext);

  // Mock data for demo purposes
  const stats = {
    totalOrders: 120,
    totalRevenue: 5400.75,
    favoriteProducts: 8,
  };

  const recentOrders = [
    { id: 1, product: 'Wireless Headphones', price: 79.99, date: '2025-08-09' },
    { id: 2, product: 'Smartphone Case', price: 19.99, date: '2025-08-08' },
    { id: 3, product: 'Laptop Stand', price: 49.99, date: '2025-08-07' },
  ];

  // Animation variants
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            Welcome, {user.username}!
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Manage your E-Commerce store, track orders, and explore insights from your dashboard.
          </p>
        </motion.section>

        {/* Overview Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow duration-300"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Total Orders</h3>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="text-3xl font-bold text-blue-600"
            >
              {stats.totalOrders}
            </motion.p>
          </motion.div>
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow duration-300"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Total Revenue</h3>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="text-3xl font-bold text-blue-600"
            >
              ${stats.totalRevenue.toFixed(2)}
            </motion.p>
          </motion.div>
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.4 }}
            className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow duration-300"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Favorite Products</h3>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="text-3xl font-bold text-blue-600"
            >
              {stats.favoriteProducts}
            </motion.p>
          </motion.div>
        </section>

        {/* Recent Orders */}
        <section className="bg-white rounded-lg shadow-md p-6 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-200">
                  <th className="p-4 text-gray-900 font-semibold">Order ID</th>
                  <th className="p-4 text-gray-900 font-semibold">Product</th>
                  <th className="p-4 text-gray-900 font-semibold">Price</th>
                  <th className="p-4 text-gray-900 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order, index) => (
                  <motion.tr
                    key={order.id}
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: index * 0.1 }}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="p-4 text-gray-700">{order.id}</td>
                    <td className="p-4 text-gray-700">{order.product}</td>
                    <td className="p-4 text-gray-700">${order.price.toFixed(2)}</td>
                    <td className="p-4 text-gray-700">{order.date}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/products"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full text-lg font-medium transition-colors duration-300"
            >
              View Products
            </Link>
            <Link
              to="/add-product"
              className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-6 py-3 rounded-full text-lg font-medium transition-colors duration-300"
            >
              Add Product
            </Link>
            <Link
              to="/reports"
              className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-full text-lg font-medium transition-colors duration-300"
            >
              View Reports
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
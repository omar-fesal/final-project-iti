import { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

function Profile() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    username: user.username,
    email: user.email,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSave = () => {
    // Simulate saving profile data (no backend integration)
    console.log('Updated profile:', formData);
    setEditMode(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Mock order history data
  const orderHistory = [
    { id: 1, product: 'Wireless Headphones', price: 79.99, date: '2025-08-09' },
    { id: 2, product: 'Smartphone Case', price: 19.99, date: '2025-08-08' },
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <section className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            Your Profile, {user.username}
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Manage your personal information and view your order history.
          </p>
        </section>

        {/* Profile Information */}
        <section className="bg-white rounded-lg shadow-md p-6 mb-12 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Profile Information</h2>
          {editMode ? (
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-1">Username</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  className="w-full p-2 border rounded-lg text-gray-700 focus:outline-none focus:border-blue-600"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full p-2 border rounded-lg text-gray-700 focus:outline-none focus:border-blue-600"
                />
              </div>
              <div className="flex space-x-4">
                <button
                  onClick={handleSave}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full font-medium transition-colors duration-300"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setEditMode(false)}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-full font-medium transition-colors duration-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-lg text-gray-700">
                <span className="font-semibold">Username:</span> {user.username}
              </p>
              <p className="text-lg text-gray-700">
                <span className="font-semibold">Email:</span> {user.email}
              </p>
              <button
                onClick={() => setEditMode(true)}
                className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-4 py-2 rounded-full font-medium transition-colors duration-300"
              >
                Edit Profile
              </button>
            </div>
          )}
        </section>

        {/* Order History */}
        <section className="bg-white rounded-lg shadow-md p-6 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Order History</h2>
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
                {orderHistory.map((order) => (
                  <tr key={order.id} className="border-b hover:bg-gray-50">
                    <td className="p-4 text-gray-700">{order.id}</td>
                    <td className="p-4 text-gray-700">{order.product}</td>
                    <td className="p-4 text-gray-700">${order.price.toFixed(2)}</td>
                    <td className="p-4 text-gray-700">{order.date}</td>
                  </tr>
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
              Shop Now
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full text-lg font-medium transition-colors duration-300"
            >
              Logout
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Profile;
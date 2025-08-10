import { Link } from 'react-router-dom';

function About() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-blue-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-yellow-300">
            About Our E-Commerce Store
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
            We are passionate about bringing you the best products with exceptional quality and service.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our Story</h2>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
          Founded in 2025, our E-Commerce Store started with a simple mission: to make shopping seamless, affordable, and enjoyable. 
          From humble beginnings, we’ve grown into a trusted platform offering a wide range of products tailored to your needs. 
          Our commitment to quality and customer satisfaction drives everything we do.
        </p>
      </section>

      {/* Our Mission Section */}
      <section className="bg-gray-200 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Our Mission</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Our mission is to empower customers by providing a curated selection of high-quality products at competitive prices. 
            We strive to create a shopping experience that is convenient, reliable, and delightful for everyone.
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Meet Our Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {/* Team Member 1 */}
          <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow duration-300">
            <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-gray-500">Photo</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900">John Doe</h3>
            <p className="text-gray-600">Founder & CEO</p>
          </div>
          {/* Team Member 2 */}
          <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow duration-300">
            <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-gray-500">Photo</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Jane Smith</h3>
            <p className="text-gray-600">Chief Marketing Officer</p>
          </div>
          {/* Team Member 3 */}
          <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow duration-300">
            <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-gray-500">Photo</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Alex Johnson</h3>
            <p className="text-gray-600">Lead Developer</p>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-yellow-400 py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Shop?</h2>
          <p className="text-lg text-gray-800 mb-6">
            Explore our wide range of products and start shopping today!
          </p>
          <Link
            to="/products"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full text-lg font-medium transition-colors duration-300"
          >
            Browse Products
          </Link>
        </div>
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

export default About;
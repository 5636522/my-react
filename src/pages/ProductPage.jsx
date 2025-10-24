import { useState } from "react";
import { NavBar } from "../componet/NavBar";
import { Footer } from "../componet/Footer";

const ProductPage = () => {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isCartOpen, setIsCartOpen] = useState(false);

  const products = [
    // T-Shirts
    {
      id: 1,
      name: "Classic Cotton Tee",
      price: 60.22,
      category: "tshirt",
      image: "/new/long3.jpg",
      description: "Soft 100% cotton t-shirt with perfect fit",
      rating: 4.8,
      reviews: 127,
    },
    {
      id: 2,
      name: "Vintage Graphic Tee",
      price: 75.99,
      category: "tshirt",
      image: "/new/Vintage Graphic Tee1.jpg",
      description: "Unique retro design for true style enthusiasts",
      rating: 4.9,
      reviews: 89,
    },
    {
      id: 3,
      name: "Athletic Performance Tee",
      price: 55.55,
      category: "tshirt",
      image: "/new/Athletic Performance Tee2.jpg",
      description: "Moisture-wicking fabric for active lifestyles",
      rating: 4.7,
      reviews: 65,
    },
    {
      id: 4,
      name: "Premium Organic Tee",
      price: 80.1,
      category: "tshirt",
      image: "/new/Premium Organic Tee1.jpg",
      description: "GOTS certified organic cotton, eco-friendly",
      rating: 4.9,
      reviews: 103,
    },

    // Electronics
    {
      id: 5,
      name: "Wireless Noise-Canceling Headphones",
      price: 199.99,
      category: "electronics",
      image: "/new/head1.jpg",
      description: "Premium sound quality with 30-hour battery life",
      rating: 4.8,
      reviews: 234,
    },
    {
      id: 6,
      name: "Smart Fitness Watch",
      price: 149.99,
      category: "electronics",
      image: "/new/Smart Fitness Watch1.jpg",
      description: "Heart rate monitoring, GPS tracking & sleep analysis",
      rating: 4.7,
      reviews: 187,
    },
    {
      id: 7,
      name: "Portable Bluetooth Speaker",
      price: 89.99,
      category: "electronics",
      image: "/new/Portable Bluetooth Speaker2.jpg",
      description: "Waterproof design with 12-hour playtime",
      rating: 4.6,
      reviews: 156,
    },
    {
      id: 8,
      name: "Wireless Charging Pad",
      price: 49.99,
      category: "electronics",
      image: "/new/Wireless Charging Pad1.jpg",
      description: "Fast charging for all Qi-compatible devices",
      rating: 4.5,
      reviews: 201,
    },
  ];

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cart
      .reduce((total, item) => total + item.price * item.quantity, 0)
      .toFixed(2);
  };

  const StarRating = ({ rating }) => {
    return (
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-4 h-4 ${
              i < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.922-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
        <span className="ml-1 text-sm text-gray-600">({rating})</span>
      </div>
    );
  };

  const CategoryButton = ({ category, label, isActive, onClick }) => (
    <button
      onClick={() => onClick(category)}
      className={`px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
        isActive
          ? "bg-indigo-600 text-white shadow-lg"
          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen w-screen bg-gray-50">
      <NavBar />
      {/* Header */}
      <header className=" sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {/*  <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-7H5.4M12 18v-4m0 0V6m0 12h6"></path>
            </svg>
            <h1 className="text-2xl font-bold text-gray-900">StyleHub</h1> */}
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-gray-700 hover:text-indigo-600 transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 3h2l.4 2M7 13h10l4-7H5.4M12 18v-4m0 0V6m0 12h6"
                ></path>
              </svg>
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Category Filter */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            <CategoryButton
              category="all"
              label="All Products"
              isActive={selectedCategory === "all"}
              onClick={setSelectedCategory}
            />
            <CategoryButton
              category="tshirt"
              label="T-Shirts"
              isActive={selectedCategory === "tshirt"}
              onClick={setSelectedCategory}
            />
            <CategoryButton
              category="electronics"
              label="Electronics"
              isActive={selectedCategory === "electronics"}
              onClick={setSelectedCategory}
            />
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
            {selectedCategory === "all"
              ? "Featured Products"
              : selectedCategory === "tshirt"
              ? "Premium T-Shirts"
              : "Latest Electronics"}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-indigo-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                    GH₵ {product.price}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>

                  <StarRating rating={product.rating} />

                  <div className="mt-6 flex items-center justify-between">
                    <button
                      onClick={() => addToCart(product)}
                      className="w-40 bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transform transition-transform duration-300 flex items-center space-x-2"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M3 3h2l.4 2M7 13h10l4-7H5.4M12 18v-4m0 0V6m0 12h6"
                        ></path>
                      </svg>
                      <span>Add to Cart</span>
                    </button>
                    {/*<button>click to see more</button>  */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose Us?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine exceptional quality with outstanding customer service
              to deliver the best shopping experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 ">
            <div className="text-center p-8 bg-gray-50 rounded-xl shadow border border-blue-300 hover:bg-blue-300  transform transition-transform duration-300 hover:scale-75 ">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow border border-blue-300 hover:bg-blue-300  transform transition-transform duration-300 hover:scale-75 ">
                <svg
                  className="w-8 h-8 text-indigo-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  ></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 ">
                Premium Quality
              </h3>
              <p className="text-gray-600">
                All our products are made with the highest quality materials and
                undergo strict quality control.
              </p>
            </div>

            <div className="text-center p-8 bg-gray-50 rounded-xl shadow border border-blue-300 hover:bg-blue-300  transform transition-transform duration-300 hover:scale-75 ">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow border border-blue-300 hover:bg-blue-300  transform transition-transform duration-300 hover:scale-75 ">
                <svg
                  className="w-8 h-8 text-indigo-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Fast Shipping
              </h3>
              <p className="text-gray-600">
                Get your orders delivered within 2-5 business days with our
                reliable shipping partners.
              </p>
            </div>

            <div className="text-center p-8 bg-gray-50 rounded-xl shadow border border-blue-300 hover:bg-blue-300  transform transition-transform duration-300 hover:scale-75 ">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow border border-blue-300 hover:bg-blue-300  transform transition-transform duration-300 hover:scale-75 ">
                <svg
                  className="w-8 h-8 text-indigo-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636"
                  ></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                7-Day Returns
              </h3>
              <p className="text-gray-600">
                Not satisfied? Return any electronics item within 7 days for a
                full refund, no questions asked.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-indigo-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl mb-8 opacity-90">
            Subscribe to our newsletter for exclusive offers and new product
            releases.
          </p>
          <div className="max-w-md mx-auto flex">
            <input
              type="email"
              placeholder="Enter your email"
              className=" border flex-grow px-4 py-3 rounded-l-lg text-gray-900 focus:outline-none"
            />
            <button className="bg-white ml-1 text-indigo-600 px-8 py-3 rounded-r-lg font-semibold hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <Footer />

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setIsCartOpen(false)}
          ></div>
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-2xl font-bold text-gray-900">
                  Your Cart ({getTotalItems()})
                </h2>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    ></path>
                  </svg>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {cart.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <svg
                      className="w-16 h-16 mx-auto mb-4 text-gray-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3 3h2l.4 2M7 13h10l4-7H5.4M12 18v-4m0 0V6m0 12h6"
                      ></path>
                    </svg>
                    <p>Your cart is empty</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center space-x-4 bg-gray-50 p-4 rounded-lg"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">
                            {item.name}
                          </h3>
                          <p className="text-gray-600">
                            GH₵ {item.price.toFixed(2)}
                          </p>
                        </div>

                        {/* + and - buttons*/}
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300"
                          >
                            -
                          </button>
                          <span className="w-8 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            ></path>
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="border-t p-6">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-semibold">Total:</span>
                    <span className="text-2xl font-bold text-indigo-600">
                      GH₵ {getTotalPrice()}
                    </span>
                  </div>
                  <button className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
                    Checkout/Send Request
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductPage;

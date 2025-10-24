import { FaDatabase } from "react-icons/fa6";

export const AdminPage = () => {
  return (
    <main className="bg-amber-500 w-screen h-screen">
      <div className=" bg-gray-300 py-8 px-4 w-100 p-30">
        <div className="w-100">
          <header className="bg-gradient-to-r from-purple-600 to-blue-600 text-gray-100 rounded-2xl overflow-hidden mb-8">
            <div className="p-8 text-center">
              <FaDatabase className="mx-auto text-4xl mb-4" />
              <h1 className="text-3xl font-bold mb-2">Admin Panel</h1>
              <p className="text-purple-100">Manage sample data for testing</p>
            </div>
          </header>

          <section className="mb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-6 rounded-2xl text-center border border-blue-100">
                <p className="text-3xl font-bold text-blue-600 mb-2">
                  {/* {listings.length} */} 0
                </p>
                <p className="text-blue-800 font-medium">Total Listings</p>
              </div>

              <div className="bg-green-50 p-6 rounded-2xl text-center border border-green-100">
                <p className="text-3xl font-bold text-green-600 mb-2">
                  {/* {listings.filter((item) => item.featured).length} */} 0
                </p>
                <p className="text-green-800 font-medium">Featured Items</p>
              </div>

              <div className="bg-purple-50 p-6 rounded-2xl text-center border border-purple-100">
                <p className="text-3xl font-bold text-purple-600 mb-2">
                  {/* {sampleListings.length} */} 0
                </p>
                <p className="text-purple-800 font-medium">
                  Sample Items Available
                </p>
              </div>
            </div>
          </section>

          {/* Add Product Form Section */}
          <section className="bg-white rounded-2xl shadow-lg p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Add Product
              </h2>
              <p className="text-gray-600">
                Fill in the details below to list your item
              </p>
            </div>

            <form className="max-w-2xl mx-auto">
              <div className="mb-6">
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-black mb-2 text-left"
                >
                  Item Name *
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Enter item name"
                  required
                  className="w-full p-3 border text-black border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label
                    htmlFor="price"
                    className="block text-sm font-semibold text-gray-700 mb-2 text-left"
                  >
                    Price (GH₵) *
                  </label>
                  <input
                    type="number"
                    name="price"
                    id="price"
                    placeholder="200"
                    required
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 text-black focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="category"
                    className="block text-sm font-semibold text-gray-700 mb-2 text-left"
                  >
                    Category *
                  </label>
                  <select
                    name="category"
                    id="category"
                    className="w-full p-3 text-black border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select category</option>
                    <option value="electronics">Electronics</option>
                    <option value="t-shirts">T-Shirts</option>
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label
                  htmlFor="description"
                  className="block text-sm font-semibold text-black text-left mb-2"
                >
                  Description *
                </label>
                <textarea
                  name="description"
                  id="description"
                  rows={4}
                  placeholder="Enter item description..."
                  className="w-full p-3 border border-gray-300 text-black rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                ></textarea>
              </div>

              <div className="mb-8">
                <label
                  htmlFor="imageUrl"
                  className="block text-sm font-semibold text-gray-700 mb-2 text-left"
                >
                  Image URL (optional)
                </label>
                <input
                  type="url"
                  name="imageUrl"
                  id="imageUrl"
                  placeholder="https://example.com/image.jpg"
                  className="w-full p-3 border border-gray-300 rounded-lg text-black focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  className="bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold py-3 px-8 rounded-lg hover:from-purple-700 hover:to-blue-700 transition duration-200"
                >
                  Post Item
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
};

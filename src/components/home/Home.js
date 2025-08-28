import banner from "../../assets/baner.png";
import { assets, categories, books as data } from "../../Data.js";

const Home = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Banner */}
      <div>
        <img src={banner} alt="banner" className="w-full rounded-lg shadow-md" />
      </div>

      {/* Books Grid */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">📚 Our Books</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {data.slice(0,4).map((item) => (
            <div
              key={item._id}
              className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition duration-300"
            >
              <img
                src={item.image}
                className="w-44 h-64 object-cover m-0 m-auto"
                alt={item.title}
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold text-gray-800">{item.title}</h2>
                <p className="text-gray-600 text-sm mt-2">{item.author}</p>
                <p className="text-gray-700 font-bold mt-2">₹{item.price}</p>
                <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                  {item.description}
                </p>

                <div className="mt-4 flex gap-2">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition">
                    Buy Now
                  </button>
                  <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded-xl hover:bg-gray-300 transition">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;

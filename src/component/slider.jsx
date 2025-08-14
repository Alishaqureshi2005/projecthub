import React from "react";
import Img from '../assets/baner.png'

const SidebarBanner = () => {
  const categories = [
    "Automobiles",
    "Clothes and wear",
    "Home interiors",
    "Computer and tech",
    "Tools, equipments",
    "Sports and outdoor",
    "Animal and pets",
    "Machinery tools",
    "More category",
  ];

  return (
    <div className="bg-gray-100 p-4 lg:p-6 rounded-lg mx-4 lg:mx-8 my-4">
      {/* Mobile Layout */}
      <div className="lg:hidden space-y-4">
        {/* Mobile Banner */}
        <div className="bg-teal-200 rounded-lg relative overflow-hidden">
          <div className="absolute inset-0 bg-black bg-opacity-20 z-10"></div>
          <div className="relative z-20 p-6 text-white">
            <h2 className="text-2xl font-medium">Latest trending</h2>
            <h1 className="text-2xl font-bold mb-4">Electronic items</h1>
            <button className="bg-white text-black font-medium py-2 px-4 rounded shadow hover:bg-gray-200 transition-colors">
              Learn more
            </button>
          </div>
          <img
            src={Img}
            alt="Electronics Banner"
            className="w-full h-48 object-cover"
          />
        </div>

        {/* Mobile Categories */}
        <div className="bg-white rounded-lg shadow-sm p-4">
          <h3 className="font-semibold mb-3 text-gray-800">Categories</h3>
          <div className="grid grid-cols-2 gap-2">
            {categories.map((item, index) => (
              <div
                key={index}
                className={`p-2 rounded cursor-pointer text-sm ${
                  index === 0 
                    ? "bg-blue-100 text-blue-600 font-medium" 
                    : "hover:bg-gray-100"
                }`}
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Promo Cards */}
        <div className="space-y-3">
          <div className="bg-white rounded-lg p-4 shadow-sm text-center">
            <div className="w-12 h-12 rounded-full bg-gray-300 mx-auto mb-2"></div>
            <p className="text-gray-600 text-sm">Hi, user<br />let's get started</p>
            <button className="bg-blue-500 text-white w-full py-2 mt-2 rounded text-sm hover:bg-blue-600 transition-colors">
              Join now
            </button>
            <button className="bg-blue-100 text-blue-600 w-full py-2 mt-2 rounded text-sm hover:bg-blue-200 transition-colors">
              Log in
            </button>
          </div>

          <div className="bg-orange-400 text-white p-4 rounded-lg shadow-sm text-sm">
            Get US $10 off with a new supplier
          </div>

          <div className="bg-teal-300 text-white p-4 rounded-lg shadow-sm text-sm">
            Send quotes with supplier preferences
          </div>
        </div>
      </div>

      {/* Desktop Layout */}
      <div className="hidden lg:flex">
        {/* Left Sidebar */}
        <div className="w-1/5 bg-white rounded-lg shadow-sm p-4 mr-4">
          <ul className="space-y-2">
            {categories.map((item, index) => (
              <li
                key={index}
                className={`p-2 rounded cursor-pointer ${
                  index === 0 
                    ? "bg-blue-100 text-blue-600 font-semibold" 
                    : "hover:bg-gray-100"
                }`}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Middle Banner */}
        <div className="w-3/5 mx-4 bg-teal-200 rounded-lg flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-black bg-opacity-20 z-10"></div>
          <div className="relative z-20 px-10 py-8 text-white">
            <h2 className="text-4xl font-medium">Latest trending</h2>
            <h1 className="text-4xl font-bold mb-4">Electronic items</h1>
            <button className="bg-white text-black font-medium py-2 px-4 rounded shadow hover:bg-gray-200 transition-colors">
              Learn more
            </button>
          </div>
          <img
            src={Img}
            alt="Electronics Banner"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Right Sidebar */}
        <div className="w-1/5 space-y-3">
          {/* Profile/Login */}
          <div className="bg-white rounded-lg p-4 shadow-sm text-center">
            <div className="w-12 h-12 rounded-full bg-gray-300 mx-auto mb-2"></div>
            <p className="text-gray-600 text-sm">Hi, user<br />let's get started</p>
            <button className="bg-blue-500 text-white w-full py-2 mt-2 rounded text-sm hover:bg-blue-600 transition-colors">
              Join now
            </button>
            <button className="bg-blue-100 text-blue-600 w-full py-2 mt-2 rounded text-sm hover:bg-blue-200 transition-colors">
              Log in
            </button>
          </div>

          {/* Promo 1 */}
          <div className="bg-orange-400 text-white p-4 rounded-lg shadow-sm text-sm">
            Get US $10 off with a new supplier
          </div>

          {/* Promo 2 */}
          <div className="bg-teal-300 text-white p-4 rounded-lg shadow-sm text-sm">
            Send quotes with supplier preferences
          </div>
        </div>
      </div>
    </div>
  );
};

export default SidebarBanner;

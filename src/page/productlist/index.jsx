import React from 'react'
import Phone from '../../assets/Ecommerce Web Design (Community)/Image/tech/3.jpg' 
import FilterSidebar from '../../component/siderbar'
const Productlist = () => {
  return (
   <div className=' flex gap-2 px-6 my-10'>
    <FilterSidebar/>
      <div className='flex flex-col gap-2 w-[75%] '>
      <div className="flex items-center border rounded-lg p-4 shadow-sm max-w-full bg-white">
        {/* Product Image */}
        <img
          src={Phone}
          alt="Canon Camera"
          className="w-32 h-32 object-cover rounded-lg"
        />
  
        {/* Product Details */}
        <div className="ml-4 flex flex-col flex-1">
          <h2 className="text-lg font-semibold">
            Canon Cmera EOS 2000, Black 10x zoom
          </h2>
  
          {/* Price Section */}
          <div className="flex items-center space-x-2 mt-1">
            <span className="text-xl font-bold text-red-500">$998.00</span>
            <span className="text-gray-400 line-through">$1128.00</span>
          </div>
  
          {/* Ratings */}
          <div className="flex items-center mt-1 space-x-2">
            <div className="flex text-yellow-400">
              {"★".repeat(4)}
              {"☆".repeat(1)}
            </div>
            <span className="text-sm text-gray-600">7.5</span>
            <span className="text-sm text-gray-500">• 154 orders</span>
            <span className="text-sm text-green-600 font-medium">• Free Shipping</span>
          </div>
  
          {/* Description */}
          <p className="text-sm text-gray-500 mt-1">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua
          </p>
  
          {/* View Details */}
          <a
            href="#"
            className="text-blue-600 text-sm font-medium mt-2 hover:underline"
          >
            View details
          </a>
        </div>
  
        {/* Favorite Icon */}
        <button className="ml-4 text-gray-400 hover:text-red-500">
          ❤️
        </button>
      </div>
      {/*  */}
      <div className="flex items-center border rounded-lg p-4 shadow-sm max-w-full bg-white">
        {/* Product Image */}
        <img
          src={Phone}
          alt="Canon Camera"
          className="w-32 h-32 object-cover rounded-lg"
        />
  
        {/* Product Details */}
        <div className="ml-4 flex flex-col flex-1">
          <h2 className="text-lg font-semibold">
            Canon Cmera EOS 2000, Black 10x zoom
          </h2>
  
          {/* Price Section */}
          <div className="flex items-center space-x-2 mt-1">
            <span className="text-xl font-bold text-red-500">$998.00</span>
            <span className="text-gray-400 line-through">$1128.00</span>
          </div>
  
          {/* Ratings */}
          <div className="flex items-center mt-1 space-x-2">
            <div className="flex text-yellow-400">
              {"★".repeat(4)}
              {"☆".repeat(1)}
            </div>
            <span className="text-sm text-gray-600">7.5</span>
            <span className="text-sm text-gray-500">• 154 orders</span>
            <span className="text-sm text-green-600 font-medium">• Free Shipping</span>
          </div>
  
          {/* Description */}
          <p className="text-sm text-gray-500 mt-1">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua
          </p>
  
          {/* View Details */}
          <a
            href="#"
            className="text-blue-600 text-sm font-medium mt-2 hover:underline"
          >
            View details
          </a>
        </div>
  
        {/* Favorite Icon */}
        <button className="ml-4 text-gray-400 hover:text-red-500">
          ❤️
        </button>
      </div>
      {/*  */}
      <div className="flex items-center border rounded-lg p-4 shadow-sm max-w-full bg-white">
        {/* Product Image */}
        <img
          src={Phone}
          alt="Canon Camera"
          className="w-32 h-32 object-cover rounded-lg"
        />
  
        {/* Product Details */}
        <div className="ml-4 flex flex-col flex-1">
          <h2 className="text-lg font-semibold">
            Canon Cmera EOS 2000, Black 10x zoom
          </h2>
  
          {/* Price Section */}
          <div className="flex items-center space-x-2 mt-1">
            <span className="text-xl font-bold text-red-500">$998.00</span>
            <span className="text-gray-400 line-through">$1128.00</span>
          </div>
  
          {/* Ratings */}
          <div className="flex items-center mt-1 space-x-2">
            <div className="flex text-yellow-400">
              {"★".repeat(4)}
              {"☆".repeat(1)}
            </div>
            <span className="text-sm text-gray-600">7.5</span>
            <span className="text-sm text-gray-500">• 154 orders</span>
            <span className="text-sm text-green-600 font-medium">• Free Shipping</span>
          </div>
  
          {/* Description */}
          <p className="text-sm text-gray-500 mt-1">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua
          </p>
  
          {/* View Details */}
          <a
            href="#"
            className="text-blue-600 text-sm font-medium mt-2 hover:underline"
          >
            View details
          </a>
        </div>
  
        {/* Favorite Icon */}
        <button className="ml-4 text-gray-400 hover:text-red-500">
          ❤️
        </button>
      </div>
      {/*  */}
      <div className="flex items-center border rounded-lg p-4 shadow-sm max-w-full bg-white">
        {/* Product Image */}
        <img
          src={Phone}
          alt="Canon Camera"
          className="w-32 h-32 object-cover rounded-lg"
        />
  
        {/* Product Details */}
        <div className="ml-4 flex flex-col flex-1">
          <h2 className="text-lg font-semibold">
            Canon Cmera EOS 2000, Black 10x zoom
          </h2>
  
          {/* Price Section */}
          <div className="flex items-center space-x-2 mt-1">
            <span className="text-xl font-bold text-red-500">$998.00</span>
            <span className="text-gray-400 line-through">$1128.00</span>
          </div>
  
          {/* Ratings */}
          <div className="flex items-center mt-1 space-x-2">
            <div className="flex text-yellow-400">
              {"★".repeat(4)}
              {"☆".repeat(1)}
            </div>
            <span className="text-sm text-gray-600">7.5</span>
            <span className="text-sm text-gray-500">• 154 orders</span>
            <span className="text-sm text-green-600 font-medium">• Free Shipping</span>
          </div>
  
          {/* Description */}
          <p className="text-sm text-gray-500 mt-1">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua
          </p>
  
          {/* View Details */}
          <a
            href="#"
            className="text-blue-600 text-sm font-medium mt-2 hover:underline"
          >
            View details
          </a>
        </div>
  
        {/* Favorite Icon */}
        <button className="ml-4 text-gray-400 hover:text-red-500">
          ❤️
        </button>
      </div>
      {/*  */}
      <div className="flex items-center border rounded-lg p-4 shadow-sm max-w-full bg-white">
        {/* Product Image */}
        <img
          src={Phone}
          alt="Canon Camera"
          className="w-32 h-32 object-cover rounded-lg"
        />
  
        {/* Product Details */}
        <div className="ml-4 flex flex-col flex-1">
          <h2 className="text-lg font-semibold">
            Canon Cmera EOS 2000, Black 10x zoom
          </h2>
  
          {/* Price Section */}
          <div className="flex items-center space-x-2 mt-1">
            <span className="text-xl font-bold text-red-500">$998.00</span>
            <span className="text-gray-400 line-through">$1128.00</span>
          </div>
  
          {/* Ratings */}
          <div className="flex items-center mt-1 space-x-2">
            <div className="flex text-yellow-400">
              {"★".repeat(4)}
              {"☆".repeat(1)}
            </div>
            <span className="text-sm text-gray-600">7.5</span>
            <span className="text-sm text-gray-500">• 154 orders</span>
            <span className="text-sm text-green-600 font-medium">• Free Shipping</span>
          </div>
  
          {/* Description */}
          <p className="text-sm text-gray-500 mt-1">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua
          </p>
  
          {/* View Details */}
          <a
            href="#"
            className="text-blue-600 text-sm font-medium mt-2 hover:underline"
          >
            View details
          </a>
        </div>
  
        {/* Favorite Icon */}
        <button className="ml-4 text-gray-400 hover:text-red-500">
          ❤️
        </button>
      </div>
      {/*  */}
      <div className="flex items-center border rounded-lg p-4 shadow-sm max-w-full bg-white">
        {/* Product Image */}
        <img
          src={Phone}
          alt="Canon Camera"
          className="w-32 h-32 object-cover rounded-lg"
        />
  
        {/* Product Details */}
        <div className="ml-4 flex flex-col flex-1">
          <h2 className="text-lg font-semibold">
            Canon Cmera EOS 2000, Black 10x zoom
          </h2>
  
          {/* Price Section */}
          <div className="flex items-center space-x-2 mt-1">
            <span className="text-xl font-bold text-red-500">$998.00</span>
            <span className="text-gray-400 line-through">$1128.00</span>
          </div>
  
          {/* Ratings */}
          <div className="flex items-center mt-1 space-x-2">
            <div className="flex text-yellow-400">
              {"★".repeat(4)}
              {"☆".repeat(1)}
            </div>
            <span className="text-sm text-gray-600">7.5</span>
            <span className="text-sm text-gray-500">• 154 orders</span>
            <span className="text-sm text-green-600 font-medium">• Free Shipping</span>
          </div>
  
          {/* Description */}
          <p className="text-sm text-gray-500 mt-1">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua
          </p>
  
          {/* View Details */}
          <a
            href="#"
            className="text-blue-600 text-sm font-medium mt-2 hover:underline"
          >
            View details
          </a>
        </div>
  
        {/* Favorite Icon */}
        <button className="ml-4 text-gray-400 hover:text-red-500">
          ❤️
        </button>
      </div>
      {/*  */}

      
      </div>
      </div>
  )
}

export default Productlist
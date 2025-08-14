import React from 'react'
import Phone from '../../assets/Ecommerce Web Design (Community)/Image/tech/3.jpg' 
import Phone2 from '../../assets/Ecommerce Web Design (Community)/Image/tech/2.jpg'
import Phone3 from '../../assets/Ecommerce Web Design (Community)/Image/tech/1.jpg'
import Phone4 from '../../assets/Ecommerce Web Design (Community)/Image/tech/4.jpg'
import Phone5 from '../../assets/Ecommerce Web Design (Community)/Image/tech/5.jpg'
import Phone6 from '../../assets/Ecommerce Web Design (Community)/Image/tech/6.jpg'
import Phone7 from '../../assets/Ecommerce Web Design (Community)/Image/tech/7.jpg'
import Phone8 from '../../assets/Ecommerce Web Design (Community)/Image/tech/8.jpg'
import Phone9 from '../../assets/Ecommerce Web Design (Community)/Image/tech/2.jpg'
import FilterSidebar from '../../component/siderbar'
import Tshirt from '../../assets/Ecommerce Web Design (Community)/Image/cloth/1.jpg'
import Jeans from '../../assets/Ecommerce Web Design (Community)/Image/cloth/4.jpg'
import Coat from '../../assets/Ecommerce Web Design (Community)/Image/cloth/3.jpg'
import Bag from '../../assets/Ecommerce Web Design (Community)/Image/cloth/5.jpg'
import Wallet from '../../assets/Ecommerce Web Design (Community)/Image/cloth/6.jpg'
import Recommend from '../../component/recommend'
const Productl2 = () => {

  return (
    <div className='flex  gap-2'>
      <FilterSidebar/>
      <div className='grid grid-cols-3 gap-4 w-[70%]'>
        
              <div className=" flex items-center flex-col rounded-lg py-10 shadow-sm  bg-white">
                {/* Product Image */}
                <img
                  src={Phone}
                  alt="Canon Camera"
                  className="w-32 h-32 object-cover "
                />
          
                {/* Product Details */}
                <div className='flex'>
                <div className="ml-4 flex flex-col flex-1">
                  {/* <h2 className="text-lg font-semibold">
                    $99.50 $1128.00
                  </h2> */}
          
                  {/* Price Section */}
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-xl font-bold ">$998.00</span>
                    <span className="text-gray-400 line-through">$1128.00</span>
                  </div>
          
                  {/* Ratings */}
                  <div className="flex items-center mt-1 space-x-2">
                    <div className="flex text-yellow-400">
                      {"★".repeat(4)}
                      {"☆".repeat(1)}
                    </div>
                    <span className="text-sm text-gray-600">7.5</span>
                    {/* <span className="text-sm text-gray-500">• 154 orders</span>
                    <span className="text-sm text-green-600 font-medium">• Free Shipping</span> */}
                  </div>
          
                  {/* Description */}
                  <div className="text-sm text-gray-500 mt-1">
                    <h1>GoPro HERO6 4K Action</h1>
                    <h1>Camera-Black</h1>
                  </div>
          
               
                </div>
          
                {/* Favorite Icon */}
                <button className="ml-4 text-gray-400 hover:text-red-500">
                  ❤️
                </button>
                </div>
              </div>
              {/*  */}
              <div className="flex flex-col items-center  rounded-lg p-4 shadow-sm max-w-2xl bg-white">
                {/* Product Image */}
                <img
                  src={Phone2}
                  alt="Canon Camera"
                  className="w-32 h-32 object-cover rounded-lg"
                />
          
                {/* Product Details */}
                <div className='flex'>
                <div className="ml-4 flex flex-col flex-1">
                  {/* <h2 className="text-lg font-semibold">
                    $99.50 $1128.00
                  </h2> */}
          
                  {/* Price Section */}
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-xl font-bold ">$998.00</span>
                    <span className="text-gray-400 line-through">$1128.00</span>
                  </div>
          
                  {/* Ratings */}
                  <div className="flex items-center mt-1 space-x-2">
                    <div className="flex text-yellow-400">
                      {"★".repeat(4)}
                      {"☆".repeat(1)}
                    </div>
                    <span className="text-sm text-gray-600">7.5</span>
                    {/* <span className="text-sm text-gray-500">• 154 orders</span>
                    <span className="text-sm text-green-600 font-medium">• Free Shipping</span> */}
                  </div>
          
                  {/* Description */}
                  <div className="text-sm text-gray-500 mt-1">
                    <h1>GoPro HERO6 4K Action</h1>
                    <h1>Camera-Black</h1>
                  </div>
          
               
                </div>
          
                {/* Favorite Icon */}
                <button className="ml-4 text-gray-400 hover:text-red-500">
                  ❤️
                </button>
                </div>
              </div>
              {/*  */}
              <div className="flex flex-col items-center  rounded-lg p-4 shadow-sm max-w-2xl bg-white">
                {/* Product Image */}
                <img
                  src={Phone3}
                  alt="Canon Camera"
                  className="w-32 h-32 object-cover rounded-lg"
                />
          
                {/* Product Details */}
                <div className='flex'>
                <div className="ml-4 flex flex-col flex-1">
                  {/* <h2 className="text-lg font-semibold">
                    $99.50 $1128.00
                  </h2> */}
          
                  {/* Price Section */}
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-xl font-bold ">$998.00</span>
                    <span className="text-gray-400 line-through">$1128.00</span>
                  </div>
          
                  {/* Ratings */}
                  <div className="flex items-center mt-1 space-x-2">
                    <div className="flex text-yellow-400">
                      {"★".repeat(4)}
                      {"☆".repeat(1)}
                    </div>
                    <span className="text-sm text-gray-600">7.5</span>
                    {/* <span className="text-sm text-gray-500">• 154 orders</span>
                    <span className="text-sm text-green-600 font-medium">• Free Shipping</span> */}
                  </div>
          
                  {/* Description */}
                  <div className="text-sm text-gray-500 mt-1">
                    <h1>GoPro HERO6 4K Action</h1>
                    <h1>Camera-Black</h1>
                  </div>
          
               
                </div>
          
                {/* Favorite Icon */}
                <button className="ml-4 text-gray-400 hover:text-red-500">
                  ❤️
                </button>
                </div>
              </div>
              {/*  */}
              <div className="flex flex-col items-center  rounded-lg p-4 shadow-sm max-w-2xl bg-white">
                {/* Product Image */}
                <img
                  src={Phone4}
                  alt="Canon Camera"
                  className="w-32 h-32 object-cover rounded-lg"
                />
          
                {/* Product Details */}
                <div className='flex'>
                <div className="ml-4 flex flex-col flex-1">
                  {/* <h2 className="text-lg font-semibold">
                    $99.50 $1128.00
                  </h2> */}
          
                  {/* Price Section */}
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-xl font-bold ">$998.00</span>
                    <span className="text-gray-400 line-through">$1128.00</span>
                  </div>
          
                  {/* Ratings */}
                  <div className="flex items-center mt-1 space-x-2">
                    <div className="flex text-yellow-400">
                      {"★".repeat(4)}
                      {"☆".repeat(1)}
                    </div>
                    <span className="text-sm text-gray-600">7.5</span>
                    {/* <span className="text-sm text-gray-500">• 154 orders</span>
                    <span className="text-sm text-green-600 font-medium">• Free Shipping</span> */}
                  </div>
          
                  {/* Description */}
                  <div className="text-sm text-gray-500 mt-1">
                    <h1>GoPro HERO6 4K Action</h1>
                    <h1>Camera-Black</h1>
                  </div>
          
               
                </div>
          
                {/* Favorite Icon */}
                <button className="ml-4 text-gray-400 hover:text-red-500">
                  ❤️
                </button>
                </div>
              </div>
              {/*  */}
              <div className="flex flex-col items-center  rounded-lg p-4 shadow-sm max-w-2xl bg-white">
                {/* Product Image */}
                <img
                  src={Phone5}
                  alt="Canon Camera"
                  className="w-32 h-32 object-cover rounded-lg"
                />
          
                {/* Product Details */}
                <div className='flex'>
                <div className="ml-4 flex flex-col flex-1">
                  {/* <h2 className="text-lg font-semibold">
                    $99.50 $1128.00
                  </h2> */}
          
                  {/* Price Section */}
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-xl font-bold ">$998.00</span>
                    <span className="text-gray-400 line-through">$1128.00</span>
                  </div>
          
                  {/* Ratings */}
                  <div className="flex items-center mt-1 space-x-2">
                    <div className="flex text-yellow-400">
                      {"★".repeat(4)}
                      {"☆".repeat(1)}
                    </div>
                    <span className="text-sm text-gray-600">7.5</span>
                    {/* <span className="text-sm text-gray-500">• 154 orders</span>
                    <span className="text-sm text-green-600 font-medium">• Free Shipping</span> */}
                  </div>
          
                  {/* Description */}
                  <div className="text-sm text-gray-500 mt-1">
                    <h1>GoPro HERO6 4K Action</h1>
                    <h1>Camera-Black</h1>
                  </div>
          
               
                </div>
          
                {/* Favorite Icon */}
                <button className="ml-4 text-gray-400 hover:text-red-500">
                  ❤️
                </button>
                </div>
              </div>
              {/*  */}
              <div className="flex flex-col items-center  rounded-lg p-4 shadow-sm max-w-2xl bg-white">
                {/* Product Image */}
                <img
                  src={Phone6}
                  alt="Canon Camera"
                  className="w-32 h-32 object-cover rounded-lg"
                />
          
                {/* Product Details */}
                <div className='flex'>
                <div className="ml-4 flex flex-col flex-1">
                  {/* <h2 className="text-lg font-semibold">
                    $99.50 $1128.00
                  </h2> */}
          
                  {/* Price Section */}
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-xl font-bold ">$998.00</span>
                    <span className="text-gray-400 line-through">$1128.00</span>
                  </div>
          
                  {/* Ratings */}
                  <div className="flex items-center mt-1 space-x-2">
                    <div className="flex text-yellow-400">
                      {"★".repeat(4)}
                      {"☆".repeat(1)}
                    </div>
                    <span className="text-sm text-gray-600">7.5</span>
                    {/* <span className="text-sm text-gray-500">• 154 orders</span>
                    <span className="text-sm text-green-600 font-medium">• Free Shipping</span> */}
                  </div>
          
                  {/* Description */}
                  <div className="text-sm text-gray-500 mt-1">
                    <h1>GoPro HERO6 4K Action</h1>
                    <h1>Camera-Black</h1>
                  </div>
          
               
                </div>
          
                {/* Favorite Icon */}
                <button className="ml-4 text-gray-400 hover:text-red-500">
                  ❤️
                </button>
                </div>
              </div>
              {/*  */}
              <div className="flex flex-col items-center  rounded-lg p-4 shadow-sm max-w-2xl bg-white">
                {/* Product Image */}
                <img
                  src={Phone7}
                  alt="Canon Camera"
                  className="w-32 h-32 object-cover rounded-lg"
                />
          
                {/* Product Details */}
                <div className='flex'>
                <div className="ml-4 flex flex-col flex-1">
                  {/* <h2 className="text-lg font-semibold">
                    $99.50 $1128.00
                  </h2> */}
          
                  {/* Price Section */}
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-xl font-bold ">$998.00</span>
                    <span className="text-gray-400 line-through">$1128.00</span>
                  </div>
          
                  {/* Ratings */}
                  <div className="flex items-center mt-1 space-x-2">
                    <div className="flex text-yellow-400">
                      {"★".repeat(4)}
                      {"☆".repeat(1)}
                    </div>
                    <span className="text-sm text-gray-600">7.5</span>
                    {/* <span className="text-sm text-gray-500">• 154 orders</span>
                    <span className="text-sm text-green-600 font-medium">• Free Shipping</span> */}
                  </div>
          
                  {/* Description */}
                  <div className="text-sm text-gray-500 mt-1">
                    <h1>GoPro HERO6 4K Action</h1>
                    <h1>Camera-Black</h1>
                  </div>
          
               
                </div>
          
                {/* Favorite Icon */}
                <button className="ml-4 text-gray-400 hover:text-red-500">
                  ❤️
                </button>
                </div>
              </div>
              {/*  */}
              <div className="flex flex-col items-center  rounded-lg p-4 shadow-sm max-w-2xl bg-white">
                {/* Product Image */}
                <img
                  src={Phone8}
                  alt="Canon Camera"
                  className="w-32 h-32 object-cover rounded-lg"
                />
          
                {/* Product Details */}
                <div className='flex'>
                <div className="ml-4 flex flex-col flex-1">
                  {/* <h2 className="text-lg font-semibold">
                    $99.50 $1128.00
                  </h2> */}
          
                  {/* Price Section */}
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-xl font-bold ">$998.00</span>
                    <span className="text-gray-400 line-through">$1128.00</span>
                  </div>
          
                  {/* Ratings */}
                  <div className="flex items-center mt-1 space-x-2">
                    <div className="flex text-yellow-400">
                      {"★".repeat(4)}
                      {"☆".repeat(1)}
                    </div>
                    <span className="text-sm text-gray-600">7.5</span>
                    {/* <span className="text-sm text-gray-500">• 154 orders</span>
                    <span className="text-sm text-green-600 font-medium">• Free Shipping</span> */}
                  </div>
          
                  {/* Description */}
                  <div className="text-sm text-gray-500 mt-1">
                    <h1>GoPro HERO6 4K Action</h1>
                    <h1>Camera-Black</h1>
                  </div>
          
               
                </div>
          
                {/* Favorite Icon */}
                <button className="ml-4 text-gray-400 hover:text-red-500">
                  ❤️
                </button>
                </div>
              </div>
              {/*  */}
              <div className="flex flex-col items-center  rounded-lg p-4 shadow-sm max-w-2xl bg-white">
                {/* Product Image */}
                <img
                  src={Phone9}
                  alt="Canon Camera"
                  className="w-32 h-32 object-cover rounded-lg"
                />
          
                {/* Product Details */}
                <div className='flex'>
                <div className="ml-4 flex flex-col flex-1">
                  {/* <h2 className="text-lg font-semibold">
                    $99.50 $1128.00
                  </h2> */}
          
                  {/* Price Section */}
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-xl font-bold ">$998.00</span>
                    <span className="text-gray-400 line-through">$1128.00</span>
                  </div>
          
                  {/* Ratings */}
                  <div className="flex items-center mt-1 space-x-2">
                    <div className="flex text-yellow-400">
                      {"★".repeat(4)}
                      {"☆".repeat(1)}
                    </div>
                    <span className="text-sm text-gray-600">7.5</span>
                    {/* <span className="text-sm text-gray-500">• 154 orders</span>
                    <span className="text-sm text-green-600 font-medium">• Free Shipping</span> */}
                  </div>
          
                  {/* Description */}
                  <div className="text-sm text-gray-500 mt-1">
                    <h1>GoPro HERO6 4K Action</h1>
                    <h1>Camera-Black</h1>
                  </div>
          
               
                </div>
          
                {/* Favorite Icon */}
                <button className="ml-4 text-gray-400 hover:text-red-500">
                  ❤️
                </button>
                </div>
              </div>
              {/*  */}
        
      </div>
    </div>
  )
}

export default Productl2
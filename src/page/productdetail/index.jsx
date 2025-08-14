import React from 'react'
import Image from '../../assets/Ecommerce Web Design (Community)/Image/cloth/1.jpg'
import Recommend from '../../component/recommend'
import { FaStar } from 'react-icons/fa'
import FilterSidebar from '../../component/siderbar'
import Tshirt from '../../assets/Ecommerce Web Design (Community)/Image/cloth/1.jpg'
import Jeans from '../../assets/Ecommerce Web Design (Community)/Image/cloth/4.jpg'
import Coat from '../../assets/Ecommerce Web Design (Community)/Image/cloth/3.jpg'
import Bag from '../../assets/Ecommerce Web Design (Community)/Image/cloth/5.jpg'
import Wallet from '../../assets/Ecommerce Web Design (Community)/Image/cloth/6.jpg'
const Productdetail = () => {
     let recommendata=[
      {imgSrc:Tshirt,
        price:"$10.30",
        tittle:"T-shirt with multiple colors for men", 
      },
       {imgSrc:Jeans,
        price:"$10.30",
        tittle:"Jeans short for men blue color", 
      },
       {imgSrc:Coat,
        price:"$12.50",
        tittle:"brown winter coat  medium size", 
      },
       {imgSrc:Bag,
        price:"$34.00",
        tittle:"jeans bag for travel  for men", 
      },
      //  {imgSrc:Wallet,
      //   price:"$99.00",
      //   tittle:"leather Wallet", 
      // },
    //    {imgSrc:Camera,
    //     price:"$9.99",
    //     tittle:"Canon camera black, 100x zoom", 
    //   },
    //     {imgSrc:Headphone,
    //     price:"$8.99",
    //     tittle:"Head set for gaming with mic", 
    //   },
    //     {imgSrc:Watch,
    //     price:"$10.30",
    //     tittle:"Smart watch silver color mordern", 
    //   },
    //     {imgSrc:Wallet ,
    //     price:"$10.30",
    //     tittle:"Blue wallet for men leather materifial", 
    //   },
    //    {imgSrc:Bag,
    //     price:"$80.95",
    //     tittle:"jeans bag for travel for men", 
    //   },
      
  
    
  
    ]
  return (
    <div>
<div>
  {/*  */}
  
{/* <FilterSidebar/> */}
    <div className="flex flex-col md:flex-row bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 p-4 max-w-5xl mx-auto">
      {/* Left Side - Images */}
      <div className="flex flex-col items-center w-full md:w-1/3">
        <img
          src={Image}
          alt="Product"
          className="rounded-md w-48 h-56 object-cover border"
        />
        <div className="flex gap-2 mt-3">
          {[...Array(5)].map((_, i) => (
            <img
              key={i}
              src={Image}
              alt="Thumb"
              className="w-12 h-12 border rounded cursor-pointer"
            />
          ))}
        </div>
      </div>

      {/* Right Side - Details */}
      <div className="flex-1 md:ml-6 mt-4 md:mt-0">
        <p className="text-green-600 font-semibold">In stock</p>
        <h2 className="text-lg font-semibold">
          Mens Long Sleeve T-shirt Cotton Base Layer Slim Muscle
        </h2>

        {/* Rating */}
        <div className="flex items-center gap-1 text-sm text-gray-600 mt-1">
          <FaStar className="text-orange-500 w-4 h-4 fill-orange-500" />
          <span className="font-bold text-orange-500">9.3</span>
          <span>• 32 reviews</span>
          <span>• 154 sold</span>
        </div>

        {/* Prices */}
        <div className="flex gap-4 mt-3">
          <div className="bg-orange-100 p-2 rounded text-center">
            <p className="text-red-600 font-bold">$98.00</p>
            <p className="text-xs text-gray-500">50-100 pcs</p>
          </div>
          <div className="bg-orange-100 p-2 rounded text-center">
            <p className="text-gray-800 font-bold">$90.00</p>
            <p className="text-xs text-gray-500">100-700 pcs</p>
          </div>
          <div className="bg-orange-100 p-2 rounded text-center">
            <p className="text-gray-800 font-bold">$78.00</p>
            <p className="text-xs text-gray-500">700+ pcs</p>
          </div>
        </div>

        {/* Details */}
        <div className="mt-4 grid grid-cols-2 gap-y-2 text-sm text-gray-700">
          <p><strong>Price:</strong> Negotiable</p>
          <p><strong>Type:</strong> Classic shoes</p>
          <p><strong>Material:</strong> Plastic material</p>
          <p><strong>Design:</strong> Modern nice</p>
          <p><strong>Customization:</strong> Customized logo and design custom packages</p>
          <p><strong>Protection:</strong> Refund Policy</p>
          <p><strong>Warranty:</strong> 2 years full warranty</p>
        </div>
      </div>

      {/* Seller Info */}
      <div className="md:w-1/4 mt-6 md:mt-0 flex flex-col items-center border-l pl-4">
        <div className="bg-gray-100 p-3 rounded-full w-12 h-12 flex items-center justify-center text-lg font-bold">
          R
        </div>
        <p className="mt-2 text-sm font-semibold">Supplier</p>
        <p className="text-sm text-gray-600">Guanjoi Trading LLC</p>
        <p className="text-xs text-gray-500 mt-1">Germany, Berlin</p>
        <p className="text-xs text-green-600">Verified Seller</p>
        <p className="text-xs text-gray-500">Worldwide shipping</p>

        <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
          Send inquiry
        </button>
        <button className="mt-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-100">
          Seller's profile
        </button>
      </div>
    </div>
  
{/*  */}

    <div className="flex gap-4 p-6 bg-white">
      {/* Left Section */}
      <div className="flex-1">
        {/* Tabs */}
        <div className="border-b border-gray-300 mb-4 flex space-x-6 text-sm font-medium">
          <button className="pb-2 border-b-2 border-blue-500 text-blue-500">
            Description
          </button>
          <button className="pb-2 text-gray-500 hover:text-blue-500">Reviews</button>
          <button className="pb-2 text-gray-500 hover:text-blue-500">Shipping</button>
          <button className="pb-2 text-gray-500 hover:text-blue-500">About seller</button>
        </div>

        {/* Description */}
        <p className="text-gray-700 text-sm leading-6 mb-4">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt
          ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
          laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in
          voluptate velit esse cillum dolore eu fugiat nulla pariatur.
        </p>

        {/* Table */}
        <table className="border border-gray-200 w-full text-sm mb-4">
          <tbody>
            <tr className="border-b border-gray-200">
              <td className="p-2 bg-gray-100 font-medium w-1/4">Model</td>
              <td className="p-2">#8786867</td>
            </tr>
            <tr className="border-b border-gray-200">
              <td className="p-2 bg-gray-100 font-medium">Style</td>
              <td className="p-2">Classic style</td>
            </tr>
            <tr className="border-b border-gray-200">
              <td className="p-2 bg-gray-100 font-medium">Certificate</td>
              <td className="p-2">ISO-898921212</td>
            </tr>
            <tr className="border-b border-gray-200">
              <td className="p-2 bg-gray-100 font-medium">Size</td>
              <td className="p-2">34mm x 450mm x 19mm</td>
            </tr>
            <tr>
              <td className="p-2 bg-gray-100 font-medium">Memory</td>
              <td className="p-2">36GB RAM</td>
            </tr>
          </tbody>
        </table>

        {/* Features */}
        <ul className="text-sm text-gray-700 space-y-1 list-disc pl-5">
          <li>Some great feature name here</li>
          <li>Lorem ipsum dolor sit amet, consectetur</li>
          <li>Duis aute irure dolor in reprehenderit</li>
          <li>Some great feature name here</li>
        </ul>
      </div>

      {/* Right Section */}
      <div className="w-72 border border-blue-300 rounded-md p-4">
        <h3 className="text-gray-800 font-semibold mb-4">You may like</h3>
        <div className="space-y-4">
          {[
            { name: "Men Blazers Sets Elegant Formal", price: "$7.00 - $99.50" },
            { name: "Men Shirt Sleeve Polo Contrast", price: "$7.00 - $99.50" },
            { name: "Apple Watch Series Space Gray", price: "$7.00 - $99.50" },
            { name: "Basketball Crew Socks Long Stuff", price: "$7.00 - $99.50" },
            { name: "New Summer Men's castrol T-Shirts", price: "$7.00 - $99.50" }
          ].map((item, idx) => (
            <div key={idx} className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gray-200 rounded"></div>
              <div className="flex-1">
                <p className="text-sm text-gray-800">{item.name}</p>
                <p className="text-xs text-gray-500">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  
<div className='px-6 mt-2'>
  <h1 className='text-2xl'>Realated Products</h1>
     <div className='grid grid-cols-4 gap-4 my-10 w-full '>
          {recommendata.map((v,k)=>{
            return(<Recommend imgSrc={v.imgSrc} key={k} price={v.price} tittle={v.tittle} 
               /> )

          }) }
        </div>
</div>
{/* <Recommend/> */}


{/*  */}
<div className='flex '>
  <div className='bg-blue-600 text-white flex w-full justify-between px-8 rounded-md items-center py-4'>
    <div><h1>Super discount on more than 100 USD</h1>
    <h1>Have your ever finally just write dummy info</h1>
    </div>
    <div><button className='bg-amber-300 rounded-md items-center px-2'>Show now</button></div>
  </div>
</div>

</div>

    </div>
    // 
    
  )
}

export default Productdetail
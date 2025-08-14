import React, { useState } from 'react'
import Brand from '../assets/Ecommerce Web Design (Community)/Brand/logo-colored.svg'
import { IoCartSharp } from 'react-icons/io5'
import { FaHeart, FaUser, FaSearch, FaBars } from 'react-icons/fa'
import { MdMessage } from 'react-icons/md'

const Header = () => {
  const [isSearchVisible, setIsSearchVisible] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className='bg-white shadow-sm'>
      {/* Desktop Header */}
      <div className='hidden md:flex justify-between items-center px-4 lg:px-8 py-4'>
        <div className='flex-shrink-0'>
          <img src={Brand} alt="Brand Logo" className='h-8 lg:h-10' />
        </div>
        
        <div className='flex w-[50%] items-center max-w-2xl'>
          <div className='w-[60%]'>
            <input 
              className='w-full border-2 px-3 py-2 rounded-l-md border-r-0 border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500'  
              type="search" 
              placeholder='Search products...' 
            />
          </div>
          <div className='w-[20%]'>
            <select className='w-full border-2 px-3 py-2 border-r-0 border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500'>
              <option value="">All Categories</option>
              <option value="electronics">Electronics</option>
              <option value="clothing">Clothing</option>
              <option value="home">Home & Garden</option>
            </select>
          </div>
          <div className='w-[20%]'>
            <button className='w-full border-2 px-3 py-2 border-blue-600 bg-blue-600 rounded-r-md text-white hover:bg-blue-700 transition-colors'>
              Search
            </button>
          </div>
        </div>
        
        <div className='flex gap-4 lg:gap-6 text-gray-600'>
          <div className='grid place-items-center cursor-pointer hover:text-blue-600 transition-colors'>
            <FaUser className='text-xl' />
            <h1 className='text-xs lg:text-sm'>Profile</h1>
          </div>
          <div className='grid place-items-center cursor-pointer hover:text-blue-600 transition-colors'>
            <MdMessage className='text-xl' />
            <h1 className='text-xs lg:text-sm'>Message</h1>
          </div>
          <div className='grid place-items-center cursor-pointer hover:text-blue-600 transition-colors'>
            <FaHeart className='text-xl' />
            <h1 className='text-xs lg:text-sm'>Orders</h1>
          </div>
          <div className='grid place-items-center cursor-pointer hover:text-blue-600 transition-colors'>
            <IoCartSharp className='text-xl' />
            <h1 className='text-xs lg:text-sm'>My Cart</h1>
          </div>
        </div>
      </div>

      {/* Mobile Header */}
      <div className='md:hidden'>
        {/* Top Mobile Bar */}
        <div className='flex justify-between items-center px-4 py-3'>
          <div className='flex items-center gap-3'>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className='p-2 hover:bg-gray-100 rounded-md'
            >
              <FaBars className='text-xl' />
            </button>
            <img src={Brand} alt="Brand Logo" className='h-8' />
          </div>
          
          <div className='flex items-center gap-3'>
            <button 
              onClick={() => setIsSearchVisible(!isSearchVisible)}
              className='p-2 hover:bg-gray-100 rounded-md'
            >
              <FaSearch className='text-xl' />
            </button>
            <div className='relative'>
              <IoCartSharp className='text-2xl cursor-pointer hover:text-blue-600' />
              <span className='absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center'>
                0
              </span>
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {isSearchVisible && (
          <div className='px-4 pb-3'>
            <div className='flex'>
              <input 
                className='flex-1 border-2 px-3 py-2 rounded-l-md border-r-0 border-blue-600 focus:outline-none'  
                type="search" 
                placeholder='Search products...' 
              />
              <button className='border-2 px-4 py-2 border-blue-600 bg-blue-600 rounded-r-md text-white hover:bg-blue-700'>
                Search
              </button>
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className='bg-white border-t border-gray-200 px-4 py-3'>
            <div className='grid grid-cols-2 gap-4 text-sm'>
              <div className='flex items-center gap-2 p-2 hover:bg-gray-100 rounded-md cursor-pointer'>
                <FaUser />
                <span>Profile</span>
              </div>
              <div className='flex items-center gap-2 p-2 hover:bg-gray-100 rounded-md cursor-pointer'>
                <MdMessage />
                <span>Message</span>
              </div>
              <div className='flex items-center gap-2 p-2 hover:bg-gray-100 rounded-md cursor-pointer'>
                <FaHeart />
                <span>Orders</span>
              </div>
              <div className='flex items-center gap-2 p-2 hover:bg-gray-100 rounded-md cursor-pointer'>
                <IoCartSharp />
                <span>My Cart</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Header
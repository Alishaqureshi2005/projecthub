import React from 'react'
import { MdMessage } from 'react-icons/md'
import Brand from '../assets/Ecommerce Web Design (Community)/Brand/logo-colored.svg'
import { FaFacebook, FaSquareInstagram } from 'react-icons/fa6'
import { AiFillTwitterCircle, AiOutlineApple } from 'react-icons/ai'
import { IoLogoLinkedin } from 'react-icons/io'
import { BsYoutube } from 'react-icons/bs'
import { FaPlay } from 'react-icons/fa'

const Footer = () => {
  return (
    <div className='bg-gray-50'>
      {/* Newsletter Section */}
      <div className='bg-gray-200 py-8 lg:py-12'>
        <div className='max-w-4xl mx-auto px-4 lg:px-8 text-center'>
          <h1 className='text-xl lg:text-2xl font-bold mb-2'>Subscribe to the newsletter</h1>
          <p className='text-gray-600 mb-6 lg:mb-8'>Get daily news on upcoming offers from many suppliers all over the world</p>
          <div className='flex flex-col sm:flex-row gap-3 justify-center items-center max-w-md mx-auto'>
            <div className='w-full sm:w-[60%]'>
              <input 
                className='w-full border-2 border-white rounded-md bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500' 
                type="text" 
                placeholder='Enter your email' 
              />
            </div>
            <button className='w-full sm:w-[40%] text-white bg-blue-600 px-4 py-2 rounded-md hover:bg-blue-700 transition-colors'>
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className='px-4 lg:px-8 py-8 lg:py-12'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8'>
            {/* Brand Section */}
            <div className='lg:col-span-2'>
              <div className='mb-4'>
                <img src={Brand} alt="Brand Logo" className='h-8 lg:h-10' />
              </div>
              <p className='text-gray-600 text-sm lg:text-base mb-4'>
                Best information about the company goes here but now lorem ipsum is
              </p>
              <div className='flex text-2xl text-gray-400 gap-3'>
                <FaSquareInstagram className='cursor-pointer hover:text-pink-500 transition-colors' />
                <FaFacebook className='cursor-pointer hover:text-blue-600 transition-colors' />
                <AiFillTwitterCircle className='cursor-pointer hover:text-blue-400 transition-colors' />
                <IoLogoLinkedin className='cursor-pointer hover:text-blue-700 transition-colors' />
                <BsYoutube className='cursor-pointer hover:text-red-600 transition-colors' />
              </div>
            </div>

            {/* About Section */}
            <div className='text-gray-600'>
              <h1 className='text-lg lg:text-xl font-semibold text-black mb-4'>About</h1>
              <div className='space-y-2 text-sm lg:text-base'>
                <h1 className='cursor-pointer hover:text-blue-600 transition-colors'>About us</h1>
                <h1 className='cursor-pointer hover:text-blue-600 transition-colors'>Find store</h1>
                <h1 className='cursor-pointer hover:text-blue-600 transition-colors'>Categories</h1>
                <h1 className='cursor-pointer hover:text-blue-600 transition-colors'>Blogs</h1>
              </div>
            </div>

            {/* Partnership Section */}
            <div className='text-gray-600'>
              <h1 className='text-lg lg:text-xl font-semibold text-black mb-4'>Partnership</h1>
              <div className='space-y-2 text-sm lg:text-base'>
                <h1 className='cursor-pointer hover:text-blue-600 transition-colors'>About us</h1>
                <h1 className='cursor-pointer hover:text-blue-600 transition-colors'>Find store</h1>
                <h1 className='cursor-pointer hover:text-blue-600 transition-colors'>Categories</h1>
                <h1 className='cursor-pointer hover:text-blue-600 transition-colors'>Blogs</h1>
              </div>
            </div>

            {/* Information Section */}
            <div className='text-gray-600'>
              <h1 className='text-lg lg:text-xl font-semibold text-black mb-4'>Information</h1>
              <div className='space-y-2 text-sm lg:text-base'>
                <h1 className='cursor-pointer hover:text-blue-600 transition-colors'>Help Center</h1>
                <h1 className='cursor-pointer hover:text-blue-600 transition-colors'>Money Refund</h1>
                <h1 className='cursor-pointer hover:text-blue-600 transition-colors'>Shipping</h1>
                <h1 className='cursor-pointer hover:text-blue-600 transition-colors'>Contact us</h1>
              </div>
            </div>

            {/* For Users Section */}
            <div className='text-gray-600'>
              <h1 className='text-lg lg:text-xl font-semibold text-black mb-4'>For users</h1>
              <div className='space-y-2 text-sm lg:text-base'>
                <h1 className='cursor-pointer hover:text-blue-600 transition-colors'>Login</h1>
                <h1 className='cursor-pointer hover:text-blue-600 transition-colors'>Register</h1>
                <h1 className='cursor-pointer hover:text-blue-600 transition-colors'>Settings</h1>
                <h1 className='cursor-pointer hover:text-blue-600 transition-colors'>Contact us</h1>
              </div>
            </div>
          </div>

          {/* App Download Section */}
          <div className='mt-8 lg:mt-12 flex flex-col sm:flex-row gap-4 justify-center lg:justify-end'>
            <div className='bg-black text-white rounded-xl flex items-center px-4 py-3 hover:bg-gray-800 transition-colors cursor-pointer'>
              <div className='text-3xl lg:text-4xl mr-3'>
                <AiOutlineApple />
              </div>
              <div>
                <h1 className='text-xs lg:text-sm'>Download in the</h1>
                <h1 className='text-lg lg:text-xl font-semibold'>Apple Store</h1>
              </div>
            </div>
            
            <div className='bg-black text-white rounded-xl flex items-center px-4 py-3 hover:bg-gray-800 transition-colors cursor-pointer'>
              <div className='text-2xl lg:text-3xl mr-3'>
                <FaPlay />
              </div>
              <div>
                <h1 className='text-xs lg:text-sm'>Get it on</h1>
                <h1 className='text-lg lg:text-xl font-semibold'>Google Play</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
import React, { useState } from 'react'
import { FaBars, FaTimes, FaChevronDown } from 'react-icons/fa'

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const menuItems = [
    { name: "All category", hasDropdown: false },
    { name: "Hot offers", hasDropdown: false },
    { name: "Gifts boxes", hasDropdown: false },
    { name: "Project", hasDropdown: false },
    { name: "Menu items", hasDropdown: false },
    { name: "Help", hasDropdown: true }
  ]

  return (
    <div className='bg-white border-b border-gray-200'>
      {/* Desktop Navbar */}
      <div className='hidden md:flex justify-between px-4 lg:px-8 items-center py-3'>
        <div className='flex gap-4 lg:gap-6 items-center'> 
          <div className='flex items-center gap-2 cursor-pointer hover:text-blue-600 transition-colors'>
            <FaBars className='text-sm' />
            <span className='text-sm font-medium'>All category</span>
          </div>
          <div className='flex gap-4 lg:gap-6 text-sm'>
            <span className='cursor-pointer hover:text-blue-600 transition-colors'>Hot offers</span>
            <span className='cursor-pointer hover:text-blue-600 transition-colors'>Gifts boxes</span>
            <span className='cursor-pointer hover:text-blue-600 transition-colors'>Project</span>
            <span className='cursor-pointer hover:text-blue-600 transition-colors'>Menu items</span>
            <div className='relative group'>
              <select className='bg-transparent cursor-pointer hover:text-blue-600 transition-colors appearance-none pr-6'>
                <option value="">Help</option>
                <option value="faq">FAQ</option>
                <option value="contact">Contact</option>
                <option value="support">Support</option>
              </select>
              <FaChevronDown className='absolute right-0 top-1/2 transform -translate-y-1/2 text-xs pointer-events-none' />
            </div>
          </div>
        </div>
        <div className='flex gap-4 lg:gap-6 text-sm'>
          <div className='relative group'>
            <select className='bg-transparent cursor-pointer hover:text-blue-600 transition-colors appearance-none pr-6'>
              <option value="">English, USD</option>
              <option value="es">Español, EUR</option>
              <option value="fr">Français, EUR</option>
            </select>
            <FaChevronDown className='absolute right-0 top-1/2 transform -translate-y-1/2 text-xs pointer-events-none' />
          </div>
          <div className='relative group'>
            <select className='bg-transparent cursor-pointer hover:text-blue-600 transition-colors appearance-none pr-6'>
              <option value="">Ship to</option>
              <option value="us">United States</option>
              <option value="uk">United Kingdom</option>
              <option value="ca">Canada</option>
            </select>
            <FaChevronDown className='absolute right-0 top-1/2 transform -translate-y-1/2 text-xs pointer-events-none' />
          </div>
        </div>
      </div>

      {/* Mobile Navbar */}
      <div className='md:hidden'>
        <div className='flex justify-between items-center px-4 py-3'>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className='flex items-center gap-2 text-sm font-medium'
          >
            <FaBars className='text-sm' />
            <span>All category</span>
          </button>
          
          <div className='flex gap-3 text-sm'>
            <select className='bg-transparent text-xs'>
              <option value="">EN, USD</option>
              <option value="es">ES, EUR</option>
            </select>
            <select className='bg-transparent text-xs'>
              <option value="">Ship to</option>
              <option value="us">US</option>
              <option value="uk">UK</option>
            </select>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className='bg-white border-t border-gray-200 px-4 py-3'>
            <div className='space-y-3'>
              {menuItems.map((item, index) => (
                <div key={index} className='flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0'>
                  <span className='text-sm cursor-pointer hover:text-blue-600 transition-colors'>
                    {item.name}
                  </span>
                  {item.hasDropdown && (
                    <FaChevronDown className='text-xs text-gray-400' />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Navbar
import React from 'react'

const CartProduct = ({item}) => {
  return (
    <div className='flex flex-col lg:flex-row justify-between gap-4 p-4 border border-gray-200 rounded-lg bg-white hover:shadow-md transition-shadow'>
      <div className='flex gap-4 flex-1'>
        {/* Product Image */}
        <div className='w-20 h-20 lg:w-24 lg:h-24 flex-shrink-0'>
          <img 
            src={item.image || 'https://via.placeholder.com/80x80?text=Product'} 
            alt="productImage" 
            className='w-full h-full object-cover rounded-md' 
          />
        </div>
        
        {/* Product Details */}
        <div className='flex-1 flex flex-col gap-2'>
          <h1 className='text-lg lg:text-xl font-bold text-gray-800 line-clamp-2'>{item.title}</h1>
          <p className='text-sm lg:text-base text-gray-500'>
            Size: {item.size}, Color: {item.color}, Material: {item.material}
          </p>
          <p className='text-sm lg:text-base text-gray-500'>Seller: {item.seller || 'Default Seller'}</p>
          
          {/* Action Buttons */}
          <div className='flex flex-col sm:flex-row gap-2 mt-2'>
            <button className='border border-gray-300 rounded-md px-3 py-2 text-red-500 hover:bg-red-50 transition-colors text-sm'>
              Remove
            </button>
            <button className='border border-gray-300 rounded-md px-3 py-2 text-blue-500 hover:bg-blue-50 transition-colors text-sm'>
              Save for later
            </button>
          </div>
        </div>
      </div>
      
      {/* Price and Quantity */}
      <div className='flex flex-col gap-3 lg:items-end'>
        <p className='text-xl lg:text-2xl font-bold text-gray-800'>${item.price}</p>
        <div className='flex items-center gap-2 border border-gray-300 rounded-md p-2'>
          <label className='text-sm font-medium text-gray-600'>Qty:</label>
          <select 
            defaultValue={item.qty}
            className='border-none outline-none bg-transparent text-sm focus:ring-0'
          >
            {[1,2,3,4,5,6,7,8,9,10].map(num => (
              <option key={num} value={num}>{num}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}

export default CartProduct
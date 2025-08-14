import React from 'react'
import CartProduct from '../../component/cartProduct'
import Tshirt from '../../assets/Ecommerce Web Design (Community)/Image/cloth/1.jpg'
import Jeans from '../../assets/Ecommerce Web Design (Community)/Image/cloth/4.jpg'
import Coat from '../../assets/Ecommerce Web Design (Community)/Image/cloth/3.jpg'
import Bag from '../../assets/Ecommerce Web Design (Community)/Image/cloth/5.jpg'
import Wallet from '../../assets/Ecommerce Web Design (Community)/Image/cloth/6.jpg'
import Recommend from '../../component/recommend'

const Cart = () => {
  const cartItems =[
    {
      image:'',
      title:"T-shirts with multiple colors, for men and lady",
      size:"Medium",
      color:"Blue",
      material:"Plastic",
      price:"100",
      qty:"1",
    },
    {
      image:"",
      title:"T-shirts with multiple colors, for men and lady",
      size:"Medium",
      color:"Blue",
      material:"Plastic",
      price:"200",
      qty:"5",
    },
    {
      image:"",
      title:"T-shirts with multiple colors, for men and lady",
      size:"Medium",
      color:"Blue",
      material:"Plastic",
      price:"240",
      qty:"9",
    },
  ]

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
    {imgSrc:Wallet,
      price:"$99.00",
      tittle:"leather Wallet", 
    },
  ]

  return (
    <div className='px-4 lg:px-8 py-6'>
      <div className='mb-6'>
        <h1 className='text-2xl lg:text-3xl font-bold text-gray-800'>My Cart (3)</h1>
      </div>
      
      <div className='flex flex-col lg:flex-row gap-6'>
        {/* Cart Items Section */}
        <div className='w-full lg:w-[70%] p-4 lg:p-6 border-2 border-gray-300 rounded-lg bg-white'>
          <div className='flex flex-col gap-4 border-b-2 border-gray-300 mb-4 pb-4'>
            {cartItems.map((item,k)=>(
              <CartProduct
                key={k}
                item={item}
              />
            ))}
          </div>
          <div className='flex flex-col sm:flex-row justify-between gap-3 mt-4'>
            <button className='border-2 border-gray-300 rounded-md p-3 bg-blue-500 text-white hover:bg-blue-600 transition-colors'>
              Back to shop
            </button>
            <button className='border-2 border-gray-300 rounded-md p-3 text-blue-500 hover:bg-blue-50 transition-colors'>
              Remove All
            </button>
          </div>
        </div>

        {/* Order Summary Section */}
        <div className='w-full lg:w-[30%] space-y-4'>
          {/* Coupon Section */}
          <div className='p-4 border-2 border-gray-300 rounded-lg bg-white'>
            <h1 className='font-semibold mb-3'>Have a coupon?</h1>
            <div className='flex gap-2'>
              <input 
                type="text" 
                placeholder='Add coupon' 
                className='flex-1 border-2 border-gray-300 rounded-l-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500' 
              />
              <button className='border-2 border-gray-300 rounded-r-md p-2 text-blue-500 hover:bg-blue-50 transition-colors'>
                Apply
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className='p-4 border-2 border-gray-300 rounded-lg bg-white space-y-3'>
            <div className='flex justify-between'>
              <h1 className='text-gray-600'>Subtotal</h1>
              <p className='text-gray-400'>$146.5</p>
            </div>
            <div className='flex justify-between'>
              <h1 className='text-gray-600'>Discount</h1>
              <p className='text-red-500'>-$60.00</p>
            </div>
            <div className='flex justify-between'>
              <h1 className='text-gray-600'>Tax:</h1>
              <p className='text-green-400'>$10.00</p>
            </div>
            <div className='flex justify-between font-bold text-lg border-t pt-3'>
              <h1>Total</h1>
              <p>$86.5</p>
            </div>
            <div className='w-full'>
              <button className='bg-green-600 text-white p-3 w-full rounded-md hover:bg-green-700 transition-colors font-semibold'>
                Checkout
              </button>
            </div>
            
            {/* Payment Methods */}
            <div className='flex justify-center gap-2 pt-4 border-t'>
              <div className='w-8 h-8 bg-gray-200 rounded'></div>
              <div className='w-8 h-8 bg-gray-200 rounded'></div>
              <div className='w-8 h-8 bg-gray-200 rounded'></div>
              <div className='w-8 h-8 bg-gray-200 rounded'></div>
              <div className='w-8 h-8 bg-gray-200 rounded'></div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Products */}
      <div className='mt-10'>
        <h2 className='text-xl lg:text-2xl font-bold mb-6'>You might also like</h2>
        <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4'>
          {recommendata.map((v,k)=>{
            return(<Recommend imgSrc={v.imgSrc} key={k} price={v.price} tittle={v.tittle} /> )
          })}
        </div>
      </div>

      {/* Promo Banner */}
      <div className='mt-10'>
        <div className='bg-blue-600 text-white flex flex-col lg:flex-row w-full justify-between px-6 lg:px-8 rounded-lg items-center py-6 lg:py-8'>
          <div className='text-center lg:text-left mb-4 lg:mb-0'>
            <h1 className='text-lg lg:text-xl font-bold mb-2'>Super discount on more than 100 USD</h1>
            <h1 className='text-sm lg:text-base opacity-90'>Have you ever finally just write dummy info</h1>
          </div>
          <div>
            <button className='bg-amber-300 text-black rounded-md px-4 py-2 font-semibold hover:bg-amber-400 transition-colors'>
              Shop now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart

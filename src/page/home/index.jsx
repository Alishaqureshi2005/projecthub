import React from 'react'
import SidebarBanner from '../../component/slider'
import Watch from '../../assets/Ecommerce Web Design (Community)/Image/tech/8.jpg'
import Laptop from '../../assets/Ecommerce Web Design (Community)/Image/tech/3.jpg'
import Headphone from '../../assets/Ecommerce Web Design (Community)/Image/tech/5.jpg'
import Camera from '../../assets/Ecommerce Web Design (Community)/Image/tech/6.jpg'
import  Procamera from '../../assets/Ecommerce Web Design (Community)/Image/tech/7.jpg'
import Disproduct from '../../component/disproduct'
import Sofachair from '../../assets/Ecommerce Web Design (Community)/Image/interior/1.jpg'
import Outdoor from '../../component/outdoor'
import Smartwatch from '../../assets/Ecommerce Web Design (Community)/Image/interior/3.jpg'
import Chair from '../../assets/Ecommerce Web Design (Community)/Image/interior/6.jpg'
import Kitchendishes from '../../assets/Ecommerce Web Design (Community)/Image/interior/5.jpg'
import Kitchenmixer from '../../assets/Ecommerce Web Design (Community)/Image/interior/9.jpg'
import Blender from '../../assets/Ecommerce Web Design (Community)/Image/interior/8.jpg'
import Homeappliance from '../../assets/Ecommerce Web Design (Community)/Image/interior/7.jpg'
import Coffeemaker from '../../assets/Ecommerce Web Design (Community)/Image/interior/4.jpg'
import Consumer from '../../component/consumer'
import Electric from '../../assets/Ecommerce Web Design (Community)/Image/tech/10.jpg'
import Phone from '../../assets/Ecommerce Web Design (Community)/Image/tech/1.jpg'
import Head from '../../assets/Ecommerce Web Design (Community)/Image/tech/9.jpg'
import { GiCheckedShield, GiPriceTag } from 'react-icons/gi'
import Recommend from '../../component/recommend'
import Tshirt from '../../assets/Ecommerce Web Design (Community)/Image/cloth/1.jpg'
import Jeans from '../../assets/Ecommerce Web Design (Community)/Image/cloth/4.jpg'
import Coat from '../../assets/Ecommerce Web Design (Community)/Image/cloth/3.jpg'
import Bag from '../../assets/Ecommerce Web Design (Community)/Image/cloth/5.jpg'
import Wallet from '../../assets/Ecommerce Web Design (Community)/Image/cloth/6.jpg'
import Image from '../../assets/img1.png'
import { FaSearch } from 'react-icons/fa'
import Image2 from '../../assets/img2.jpg'
import Image3 from '../../assets/image.png'
import Img from '../../assets/fima.png'
import { MdOutlineSend } from 'react-icons/md'
import { FaBoxArchive } from 'react-icons/fa6'

const Home = () => {
  let disdata = [
    {
      imgSrc: Watch,
      title: "Smartwatch",
      desc: "25%"
    },
    {
      imgSrc: Laptop,
      title: "Laptop",
      desc: "-15%"
    },
    {
      imgSrc: Procamera,
      title: " Gopro camera",
      desc: "-40%"
    },
    {
      imgSrc: Headphone,
      title: "Headphone",
      desc: "-25%"
    },
    {
      imgSrc: Camera,
      title: "Canon camera",
      desc: "-25%"
    },

  ]
  let outdoordata=[
    {
      imgSrc: Sofachair,
      tittlename:'Soft chair',
      tittle:'From',
      desc: 'USD 19',
    },
     {
      imgSrc: Chair,
      tittlename:'Soft & chair',
      tittle:'From',
      desc: 'USD 19',
    },
     {
      imgSrc:Kitchendishes ,
      tittlename:'kitchendishes',
      tittle:'From',
      desc: 'USD 19',
    },
     {
      imgSrc: Smartwatch,
      tittlename:'Smartwatch',
      tittle:'From',
      desc: 'USD 19',
    },
     {
      imgSrc: Kitchenmixer,
      tittlename:'Kitchen mixer',
      tittle:'From',
      desc: 'USD 100',
    },
     {
      imgSrc: Blender,
      tittlename:'Blender',
      tittle:'From',
      desc: 'USD 39',
    },
    {
      imgSrc: Homeappliance,
      tittlename:'Home appliance',
      tittle:'From',
      desc: 'USD 19',
    },
    {
      imgSrc: Coffeemaker,
      tittlename:'Coffee maker',
      tittle:'From',
      desc: 'USD 10',
    },
  ]
  let consumerdata =[
     {
      imgSrc:Watch,
      tittlename:'Smart watches',
      tittle:'From',
      desc: 'USD 10',
    },
    {
     imgSrc: Camera,
     tittlename:'Camera',
     tittle:'From',
     desc: 'USD 10',
   },
     {
      imgSrc: Head,
      tittlename:'Head phone',
      tittle:'From',
      desc: 'USD 10',
    },
     {
      imgSrc:Watch,
      tittlename:'Smart watches',
      tittle:'From',
      desc: 'USD 10',
    },
     {
      imgSrc: Headphone,
      tittlename:'Gaming set',
      tittle:'From',
      desc: 'USD 10',
    },
     {
      imgSrc: Laptop,
      tittlename:'Laptop & PC',
      tittle:'From',
      desc: 'USD 10',
    },
     {
      imgSrc: Phone,
      tittlename:'Coffee maker',
      tittle:'From',
      desc: 'USD 10',
    }, {
      imgSrc:Electric ,
      tittlename:'Electric kattle',
      tittle:'From',
      desc: 'USD 10',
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
     {imgSrc:Camera,
      price:"$9.99",
      tittle:"Canon camera black, 100x zoom", 
    },
      {imgSrc:Headphone,
      price:"$8.99",
      tittle:"Head set for gaming with mic", 
    },
      {imgSrc:Watch,
      price:"$10.30",
      tittle:"Smart watch silver color mordern", 
    },
      {imgSrc:Wallet ,
      price:"$10.30",
      tittle:"Blue wallet for men leather materifial", 
    },
     {imgSrc:Bag,
      price:"$80.95",
      tittle:"jeans bag for travel for men", 
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <SidebarBanner />
      
      {/* Deals and Offers Section */}
      <section className='px-4 lg:px-8 my-6'>
        <div className='rounded-lg shadow-lg shadow-black/20 flex flex-col lg:flex-row bg-white overflow-hidden'>
          <div className='w-full lg:w-[30%] gap-2 border-b lg:border-b-0 lg:border-r border-gray-200 p-4 lg:p-6'>
            <div>
              <h1 className='text-xl lg:text-2xl font-bold text-gray-800'>Deals and offer</h1>
              <h1 className='text-lg lg:text-xl text-gray-600'>Hygiene equipment</h1>
            </div>
            <div className='flex gap-2 mt-4 lg:mt-6'>
              <div className='border border-gray-300 p-2 bg-gray-500 rounded-md text-white w-[20%] text-center'>
                <h1 className='text-sm lg:text-base font-bold'>04</h1>
                <h1 className='text-xs'>Days</h1>
              </div>
              <div className='border border-gray-300 p-2 bg-gray-500 rounded-md text-white w-[20%] text-center'>
                <h1 className='text-sm lg:text-base font-bold'>13</h1>
                <h1 className='text-xs'>Hour</h1>
              </div>
              <div className='border border-gray-300 p-2 bg-gray-500 rounded-md text-white w-[20%] text-center'>
                <h1 className='text-sm lg:text-base font-bold'>34</h1>
                <h1 className='text-xs'>Min</h1>
              </div>
              <div className='border border-gray-300 p-2 bg-gray-500 rounded-md text-white w-[20%] text-center'>
                <h1 className='text-sm lg:text-base font-bold'>56</h1>
                <h1 className='text-xs'>Sec</h1>
              </div>
            </div>
          </div>
          <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 lg:gap-4 p-4 lg:p-6'>
            {disdata.map((v,k)=>{
              return(<Disproduct imgSrc={v.imgSrc} key={k} tittle={v.title} discount={v.desc} /> )
            })}
          </div>
        </div>
      </section>

      {/* Home and Outdoor Section */}
      <section className='flex flex-col lg:flex-row px-4 lg:px-8 my-6 gap-4 lg:gap-0'>
        <div className='w-full lg:w-[25%] border-b lg:border-b-0 lg:border-r border-gray-200 relative flex bg-white rounded-lg overflow-hidden'>
          <div className='w-full h-full'>
            <img className='w-full h-48 lg:h-full object-cover' src={Image2} alt="Home and Outdoor" />
          </div>
          <div className='absolute top-0 pt-4 pl-4 w-full h-full'>
            <h1 className='text-xl lg:text-2xl font-bold text-white drop-shadow-lg'>Home and</h1>
            <h2 className='text-xl lg:text-2xl font-bold text-white drop-shadow-lg'>Outdoor</h2>
            <button className='bg-yellow-100 rounded-md px-3 py-1 lg:px-4 lg:py-2 text-sm lg:text-base font-medium hover:bg-yellow-200 transition-colors'>
              Source now
            </button>
          </div>
        </div>
        
        <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 w-full lg:w-[75%] gap-2 lg:gap-4'>
          {outdoordata.map((v,k)=>{
            return(<Outdoor imgSrc={v.imgSrc} key={k} tittlename={v.tittlename} desc={v.desc} tittle={v.tittle} /> )
          })}
        </div>
      </section>

      {/* Consumer Electronics Section */}
      <section className='flex flex-col lg:flex-row px-4 lg:px-8 mb-10 gap-4 lg:gap-0'>
        <div className='w-full lg:w-[25%] border-b lg:border-b-0 lg:border-r border-gray-200 relative bg-white rounded-lg overflow-hidden'>
          <div className='w-full h-full'>
            <img className='w-full h-48 lg:h-full object-cover' src={Image3} alt="Consumer Electronics" />
          </div>
          <div className='absolute top-0 left-0 pt-4 pl-4 w-full h-full'>
            <h1 className='text-xl lg:text-2xl font-bold text-white drop-shadow-lg'>Consumer</h1>
            <h1 className='text-xl lg:text-2xl font-bold text-white drop-shadow-lg'>Electronics and</h1>
            <h1 className='text-xl lg:text-2xl font-bold text-white drop-shadow-lg'>Gadgets</h1>
            <button className='bg-yellow-100 rounded-md px-3 py-1 lg:px-4 lg:py-2 text-sm lg:text-base font-medium hover:bg-yellow-200 transition-colors'>
              Source now
            </button>
          </div>
        </div>
        
        <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 w-full lg:w-[75%] gap-2 lg:gap-4'>
          {consumerdata.map((v,k)=>{
            return(<Outdoor imgSrc={v.imgSrc} key={k} tittlename={v.tittlename} desc={v.desc} tittle={v.tittle} /> )
          })}
        </div>
      </section>

      {/* Quote Section */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-400 p-4 lg:p-6 rounded-lg mx-4 lg:mx-8 mb-10">
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-6">
          {/* Left Section */}
          <div className="text-white lg:w-1/2 p-4 lg:p-6">
            <h2 className="text-2xl lg:text-3xl font-bold mb-4 leading-snug">
              An easy way to send requests to all suppliers
            </h2>
            <p className="text-white/80 text-sm lg:text-base">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt.
            </p>
          </div>

          {/* Right Section */}
          <div className="bg-white rounded-lg shadow-lg p-4 lg:p-6 lg:w-1/2 w-full max-w-sm">
            <h3 className="text-lg font-semibold mb-4">
              Send quote to suppliers
            </h3>

            {/* Item input */}
            <input
              type="text"
              placeholder="What item you need?"
              className="w-full border rounded-lg p-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Details textarea */}
            <textarea
              placeholder="Type more details"
              className="w-full border rounded-lg p-2 mb-3 h-20 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>

            {/* Quantity and Unit */}
            <div className="flex gap-2 mb-4">
              <input
                type="number"
                placeholder="Quantity"
                className="flex-1 border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <select className="border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>Pcs</option>
                <option>Kgs</option>
                <option>Boxes</option>
              </select>
            </div>

            {/* Button */}
            <button className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg w-full transition-colors">
              Send inquiry
            </button>
          </div>
        </div>
      </div>

      {/* Recommend Items Section */}
      <div className='px-4 lg:px-8 mb-10'>
        <h1 className='text-xl lg:text-2xl font-bold mb-4'>Recommend items</h1>
        <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4'>
          {recommendata.map((v,k)=>{
            return(<Recommend imgSrc={v.imgSrc} key={k} price={v.price} tittle={v.tittle} /> )
          })}
        </div>
      </div>

      {/* Extra Services Section */}
      <div className='px-4 lg:px-8 mb-10'>
        <h1 className='text-xl lg:text-2xl font-bold mb-4'>Our extra services</h1>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
          <div className='rounded-lg border border-gray-200 bg-white overflow-hidden hover:shadow-lg transition-shadow'>
            <div className='relative'>
              <div><img className='w-full aspect-[3/1] object-cover' src={Image} alt="Source from industry hubs" /></div>
              <div className='absolute right-4 bg-gray-300 w-12 h-12 px-2 -bottom-6 grid place-items-center rounded-full shadow-lg'>
                <FaSearch className='text-gray-600' />
              </div>
            </div>
            <div className='bg-white text-black px-4 pt-8 pb-4'>
              <h1 className='font-semibold'>Source from</h1>
              <h1 className='font-semibold'>industry hubs</h1>
            </div>
          </div>
          
          <div className='rounded-lg border border-gray-200 bg-white overflow-hidden hover:shadow-lg transition-shadow'>
            <div className='relative'>
              <div><img className='w-full aspect-[3/1] object-cover' src={Image} alt="Customize Your Product" /></div>
              <div className='absolute right-4 bg-gray-300 w-12 h-12 px-2 -bottom-6 grid place-items-center rounded-full shadow-lg'>
                <FaBoxArchive className='text-gray-600' />
              </div>
            </div>
            <div className='bg-white text-black px-4 pt-8 pb-4'>
              <h1 className='font-semibold'>Customize Your</h1>
              <h1 className='font-semibold'>Product</h1>
            </div>
          </div>
          
          <div className='rounded-lg border border-gray-200 bg-white overflow-hidden hover:shadow-lg transition-shadow'>
            <div className='relative'>
              <div><img className='w-full aspect-[3/1] object-cover' src={Image} alt="Fast reliable shipping" /></div>
              <div className='absolute right-4 bg-gray-300 w-12 h-12 px-2 -bottom-6 grid place-items-center rounded-full shadow-lg'>
                <MdOutlineSend className='text-gray-600' />
              </div>
            </div>
            <div className='bg-white text-black px-4 pt-8 pb-4'>
              <h1 className='font-semibold'>Fast reliable shipping</h1>
              <h1 className='font-semibold'>by Ocean or air</h1>
            </div>
          </div>
          
          <div className='rounded-lg border border-gray-200 bg-white overflow-hidden hover:shadow-lg transition-shadow'>
            <div className='relative'>
              <div><img className='w-full aspect-[3/1] object-cover' src={Image} alt="Product Monitoring" /></div>
              <div className='absolute right-4 bg-gray-300 w-12 h-12 px-2 -bottom-6 grid place-items-center rounded-full shadow-lg'>
                <GiCheckedShield className='text-gray-600' />
              </div>
            </div>
            <div className='bg-white text-black px-4 pt-8 pb-4'>
              <h1 className='font-semibold'>Product Monitoring</h1>
              <h1 className='font-semibold'>and inspection</h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home 
import React from 'react'

const Recommend = ({imgSrc, price, tittle}) => {
  return (
    <div className='flex flex-col border border-gray-200 justify-center items-center rounded-lg bg-white hover:shadow-lg transition-shadow p-3 lg:p-4'>
      <div className='w-full flex justify-center mb-3'>
        <img 
          className='w-full max-w-[120px] lg:max-w-[150px] h-auto object-contain' 
          src={imgSrc} 
          alt={tittle} 
        />
      </div>
      <div className='text-center gap-2 px-2 lg:px-4'>
        <h2 className='text-lg lg:text-xl font-bold text-gray-800 mb-2'>{price}</h2>
        <h1 className='text-sm lg:text-base text-gray-600 leading-tight'>{tittle}</h1>
      </div>
    </div>
  )
}

export default Recommend
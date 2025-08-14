import React from 'react'

const Disproduct = ({imgSrc, tittle, discount}) => {
  return (
    <div className='flex flex-col items-center justify-center border-r border-gray-200 gap-2 p-2 lg:p-4 hover:bg-gray-50 transition-colors'>
      {/* cardhead */}
      <div className='w-full flex justify-center items-center'>
        <img className='w-full max-w-[80px] lg:max-w-[100px] h-auto object-contain' src={imgSrc} alt={tittle} />
      </div>
      {/* cardbody */}
      <div className='flex flex-col items-center gap-2 text-center'>
        <h1 className='text-sm lg:text-base font-medium text-gray-800'>{tittle}</h1>
        <h2 className='bg-pink-300 rounded-full w-fit px-3 py-1 text-xs lg:text-sm font-semibold text-pink-800'>
          {discount}
        </h2>
      </div>
    </div>
  ) 
}

export default Disproduct
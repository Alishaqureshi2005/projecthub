import React from 'react'

const Outdoor = ({imgSrc, tittlename, tittle, desc}) => {
  return (
    <div className='flex border border-gray-200 p-3 lg:p-4 justify-between items-center bg-white hover:shadow-md transition-shadow rounded-lg'>
      {/* cardhead */}
      <div className='flex-1 gap-1 lg:gap-2'>
        <h2 className='text-sm lg:text-base font-medium text-gray-800'>{tittlename}</h2>
        <h1 className='text-xs lg:text-sm text-gray-500'>{tittle}</h1>
        <h2 className='text-xs lg:text-sm font-semibold text-gray-700'>{desc}</h2>
      </div>
      {/* cardbody */}
      <div className='w-[40%] flex justify-end'>
        <img className='w-full max-w-[60px] lg:max-w-[80px] h-auto object-contain' src={imgSrc} alt={tittlename} />
      </div>
    </div>
  )
}

export default Outdoor
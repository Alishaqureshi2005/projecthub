import React from 'react'

const Consumer = ({imgSrc,tittlename,tittle,desc}) => {
  return (
            <div className='flex border-r  px-2 justify-between border-t '>
{/* cardhead */}
<div className='gap-2 '>
    <h2 className='text-md'>{tittlename}</h2>
    <h1 className='text-gray-400'>{tittle}</h1>
    <h2 className='text-gray-400'>{desc}</h2>
</div>
{/* cardbody */}

<div className='w-[40%] justify-end '>
    <img className='' src={imgSrc} alt="" />
</div>
    </div>
  )
}

export default Consumer
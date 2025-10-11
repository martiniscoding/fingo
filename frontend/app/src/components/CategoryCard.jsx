import React from 'react'

function CategoryCard({image,category}) {
  return (
    <div className='relative  bg-white shadow flex flex-col size-40 rounded-xl  shrink-0 justify-between '>
        <img src={image} alt="" className='w-full  rounded-xl h-full  hover:scale-110 transition-transform duration-300' />
        <div className='text-black overflow-hidden  truncate  flex items-center justify-center absolute bottom-0 bg-white/50 w-full rounded-b-xl text-sm font-semibold backdrop-blur-xl'><span>{category}</span></div>
    </div>
  )
}

export default CategoryCard
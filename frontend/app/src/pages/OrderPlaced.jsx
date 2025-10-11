import React from 'react'
import { FaCheckCircle } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
function OrderPlaced() {
    const navigate=useNavigate()
  return (
    <div className='w-screen h-screen bg-orange-100  items-center justify-center flex flex-col gap-2'>
        <span className='size-15  bg-white rounded-full'><FaCheckCircle className='w-full h-full text-green-500 '></FaCheckCircle></span>
        <div className='text-black font-bold text-xl '>Order Placed</div>
       <div className='flex flex-col items-center justify-center'>
         <div className='text-gray-500 font-semibold flex justify-center items-center w-full'>Thanks for choosing Fingo , your order is being 
            prepared , <br /> 

        </div>
        <div className='text-gray-500 font-semibold '>you can track your order in "My Orders" section</div>
       </div>
       <button onClick={()=>{
        navigate("/my-orders")
       }} className='bg-orange-500 px-4 py-2 font-semibold text-white rounded-xl hover:bg-orange-700'>Back to My Orders </button>
    </div>
  )
}

export default OrderPlaced
import React from 'react'
import { useSelector } from 'react-redux'
import UserOrderCard from '../components/UserOrderCard'
import OwnerOrderCard from '../components/OwnerOrderCard'
import { IoArrowBack } from 'react-icons/io5'
import { useNavigate } from 'react-router-dom'

function MyOrders() {
    const user = useSelector((state)=>{
        return state.user 
    })
    const navigate = useNavigate()
  return (
   <div className='flex flex-col items-center py-10 w-screen h-screen relative bg-orange-100 gap-3 overflow-auto'>
    
        <div className='flex gap-2 items-center'>
            <span onClick={()=>{
                navigate(-1)
            }} className='size-8 bg-orange-500 rounded p-1 text-white'><IoArrowBack className='text-4xl w-full h-full'></IoArrowBack></span>
            <div className='  font-bold text-2xl bg-white px-10'>My Orders </div>
        </div>
        {
            user.myOrders && user.myOrders.length>0 ?(
               <div className='flex flex-col gap-2 w-full items-center  '>
                {
                    user.userData.role=="user"&&(
                         user.myOrders.map((item,index)=>{
                        return <UserOrderCard data={item} key={index}></UserOrderCard>
                    })

                    )
                   
                }
                {
                    user.userData.role=="owner"&&(
                         user.myOrders.map((item,index)=>{
                        return <OwnerOrderCard data={item} key={index}></OwnerOrderCard>
                    })
                    )
                }
               </div>
            ):(
                <div>no order yet </div>
            )
        }
    </div>
   
  )
}

export default MyOrders
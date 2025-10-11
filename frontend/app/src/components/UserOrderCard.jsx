import React from 'react'

function UserOrderCard(props) {
    const date = props.data.createdAt.split("T")[0]
    console.log(date)
  return (
    <div className='bg-white space-y-4 shrink-0  shadow-xl w-[70%] flex flex-col p-2 rounded-xl border-3 border-gray-500'>
        <div className='w-full flex justify-between border-b pb-2 '>
            <div className='flex flex-col gap-2'>
                <p className='font-bold'>Order id: <span className='font-normal text-sm'>{props.data._id}</span></p>
                <p>{date}</p>
            </div>
            <div className='flex flex-col gap-2 items-center'>
               <p className='bg-red-500 text-white font-bold px-3 rounded '> {props.data.paymentMethod}</p>
               <p className='text-blue-500 font-bold'>{props.data.status}</p>

            </div>
        </div>
        <div className='flex flex-col gap-3'>
            {props.data.shopOrder.map((shop)=>{
                return <div className='flex flex-col gap-2 '>
                     <p className='font-bold text-orange-500 text-xl '>{shop.shop.name}</p>
                     <div className=' grid grid-cols-5 gap-2  '>
                        {
                        shop.shopOrderItems.map((item)=>{
                            return <div className='relative border-2 rounded-xl shrink-0 col-span-1  '>
                                <img src={item.item.image} className='rounded-t-xl w-full h-40'  alt="" />
                                <div className='relative bottom-0 bg-white rounded-b-xl text-center'>
                                    <p>{item.name}</p>
                                    <p className='text-gray-500 text-sm'>Qnt: {item.quantity}*{item.price}</p>
                                </div>
                               
                            </div>
                        })
                     } 
                     </div>
                      <div className='w-full flex justify-between border-b py-2'>
                                    <p>Subtotal:${shop.subtotal}</p>
                                    <p className='text-blue-500 font-bold'>{shop.status}</p>
                        </div>
                   </div>
            
            })}
        </div>
        <div className='w-full flex justify-between'>
            <p className='font-bold '>Total:${props.data.totalAmount}</p>
            <button className='bg-orange-500  py-1 px-3 rounded-xl text-white font-bold'>Track Order</button>
        </div>
    </div>
  )
}

export default UserOrderCard
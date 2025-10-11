import React from 'react'
import { useSelector } from 'react-redux'
import Userdahboard from '../components/Navbar'
import OwnerDashBoard from '../components/OwnerDashBoard'
import DeliveryBoyDashBoard from '../components/DeliveryBoyDashBoard'
import UserDashBoard from '../components/UserDashBoard'

function Home() {
    const user= useSelector((state)=>{
        return state.user
    })
  return (
    <div className='w-screen h-screen'>
        {user.userData.role=="user" && <UserDashBoard></UserDashBoard>}
        {user.userData.role=="owner" && <OwnerDashBoard></OwnerDashBoard>}
        {user.userData.role=="delivery" && <DeliveryBoyDashBoard></DeliveryBoyDashBoard>}
    </div>
  )
}

export default Home
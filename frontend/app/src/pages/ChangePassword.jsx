import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import axios from 'axios'
function ChangePassword() {
    const [message,setMessage]=useState("")
    const user=useSelector((state)=>{
        return state.user
    })
    const [password,setPassword]=useState()
    const [password2,setPassword2]=useState()
    const changePassword = async()=>{
        try{
            if(password!=password2){
                setMessage("passwords do not match")
                return 
            }
            const res = await axios.post("http://localhost:8000/api/auth/reset-password",{
                password:password,
                email:user.otpEmail
            })
            setMessage(res.data.msg)
        }
        catch(e){
            console.log(`error is comming from changepassword ${e.message}`)
        }
    }
  return (
    <div className='flex flex-col bg-orange-100 w-screen h-screen items-center justify-center'>
  <div className='flex flex-col items-center bg-white px-20 py-10 rounded shadow-md gap-5'>
    
    {/* Heading */}
    <div className='font-black text-orange-500 text-xl'>Reset Password</div>
    
    {/* Inputs */}
    <div className='flex flex-col gap-3 w-full'>
      <p className='text-center text-sm'>Enter your new password</p> 
      <input 
        onChange={(e)=> setPassword(e.target.value)} 
        type="password" 
        className='text-center bg-orange-200 border-orange-500 border rounded py-2'
      />
      <input 
        onChange={(e)=> setPassword2(e.target.value)} 
        type="password" 
        className='text-center bg-orange-200 border-orange-500 border rounded py-2'
      />
    </div>
    
    {/* Button */}
    <button 
      onClick={changePassword} 
      className='bg-orange-500 rounded px-4 py-2 text-white font-bold w-full'
    >
      Change Password
    </button>

    {/* Message */}
    <div className='text-sm text-gray-600'>{message}</div>
  </div>
</div>

  )
}

export default ChangePassword
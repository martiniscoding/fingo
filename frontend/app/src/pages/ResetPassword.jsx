import axios from 'axios'
import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { setotpEmail } from '../redux/userSlice'

function ResetPassword() {
    const navigate=useNavigate()
      const dispatch=useDispatch()
    const [email,setEmail]=useState()
    const [otp,setOtp]=useState()
    const [Otpsent,setSendOtp]=useState(false)
    const [message,setMessage]=useState()
    const [otpCheck,setOtpcheck]=useState(false)
    const sendOtp= async()=>{
      
        try{
            const res = await axios.post("http://localhost:8000/api/auth/send-otp",{
           email:email
        },{
            withCredentials: true
        })
        setSendOtp(true)
        dispatch(setotpEmail(email))
        }
        catch(e){
            console.log(`error is coming from send otp ${e.message}`)
        }
    }
    const checkOtp= async()=>{
        try{
            const res = await axios.post("http://localhost:8000/api/auth/match-otp",{
                otp:otp,
                email:email
            },{
                withCredentials:true
            })
            navigate("/change-password")

        }
        catch(e){
            console.log(`error is comming from check otp ${e.message}`)
            setMessage(e?.response?.data?.msg)
        }
    }
    
  return (
    <div className='w-screen h-screen flex items-center justify-center bg-orange-100'>
        {
            !Otpsent?(
                <div className=' flex flex-col items-center bg-white p-10 '>
        <div className='font-black text-orange-500'>Reset Password </div>
        <div className='flex flex-col gap-2'>
            <p>Enter the email registered with this account </p> 
            <input onChange={(e)=>{
                setEmail(e.target.value)
            }} type="email" className='text-center bg-orange-200 border-orange-500 border rounded mx-4'/>
        </div>
        <div className='mt-5'>
            <button onClick={sendOtp} className='bg-orange-500 rounded px-4 text-white font-bold'>Send OTP</button>
        </div>

        </div>
            ):(
                 <div className=' flex flex-col items-center bg-white p-10 '>
        <div className='font-black text-orange-500'>Reset Password </div>
        <div className='flex flex-col gap-2'>
            <p>Enter the OTP sent to your registered email </p> 
            <input onChange={(e)=>{
                setOtp(e.target.value)
            }} type="text" className='bg-orange-200 border-orange-500 border rounded mx-4'/>
        </div>
        <div className='mt-5'>
            <button onClick={checkOtp} className='bg-orange-500 rounded px-4 text-white font-bold'>Verify OTP</button>
        </div>
        <div>
            {message}
        </div>

        </div>
            )
        }
        
    </div>
  )
}

export default ResetPassword
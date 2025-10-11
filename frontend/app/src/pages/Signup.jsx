import { signInWithPopup } from 'firebase/auth'
import { GoogleAuthProvider } from 'firebase/auth'
import React, { useState } from 'react'
import { BsEye } from 'react-icons/bs'
import { FaEye } from 'react-icons/fa'
import { FcGoogle } from 'react-icons/fc'
import { GoEyeClosed } from 'react-icons/go'
import { useNavigate } from 'react-router-dom'
import { auth } from '../../firebase.js'
import axios from 'axios'
import { BACKEND_URL } from '../App.jsx'
import toast from 'react-hot-toast'
import { ClipLoader } from "react-spinners";

function Signup() {
    const [err,Seterr]=useState("")
    const [loading,setLaoding]= useState(false)
      const navigate= useNavigate()
    const [signup, setSignup]= useState({
        fullName:"",
        email:"",
        password:"",
        mobile:""
    })

    const changeSignUpInput= (e)=>{
        setSignup((prev)=>{
            return {...prev,
                [e.target.name]:e.target.value
            }
        })
        console.log(signup)
    }
      const [bg, setbg]= useState("user")
     const handleGoogleAuth=async()=>{
        try{
           if(!signup.mobile){
            return alert("mobile number is required")

           }
            const provider = new GoogleAuthProvider()
            const result = await signInWithPopup(auth,provider)
            const data= await axios.post(`${BACKEND_URL}/api/auth/google-auth`, {
                fullName:result.user.displayName,
                mobile:signup.mobile,
                email:result.user.email,
                role:bg
            })

            if(data){
                setLaoding(false)
                toast.success("registered successfully")
                navigate("/signin")
            }
        }
        catch(e){
            setLaoding(false)
            toast.error(e.response?.data?.msg)
        }

    }
   
    const submitSignUp= async()=>{
        try{
            setLaoding(true)
            const res = await axios.post(`${BACKEND_URL}/api/auth/signup`, {
                
                fullName: signup.fullName,
                email:signup.email,
                password:signup.password,
                mobile:signup.mobile,
                role:bg
            }, {withCredentials: true})
            setLaoding(false)
            toast.success("user registered")
            navigate("/signin")

        }
        catch(e){
            setLaoding(false)
            Seterr(e?.response?.data?.msg)
            toast.error("could not register")
            console.log(`submit sign up ${e.message}`)
        }
    }
    const [showpassword, setShowpassword]= useState(false)
   
  return (
    <div className='bg-[url("/image/auth.bg.jpg")]  bg-cover flex items-center justify-center h-screen w-screen '>

        <div className=' border border-white bg-white  w-1/4  p-5 relative shadow-2xl rounded'>
        {
            loading?(
                <ClipLoader className='absolute top-70 left-50'></ClipLoader>
            ):(
                <div></div>
            )
        }
        <div className=' font-bold text-orange-500 text-xl '>
            Fingo
        </div>
        <div className=''>
            Create your account to get started with delicious food deliveries 
        </div>
        <div className='flex flex-col my-2 mt-4 '>
            <p className='font-bold text-zinc-400'>Full Name</p>
            <input onChange={(e)=>{
                changeSignUpInput(e)
            }} name='fullName' type="text" className='border  rounded border-zinc-200' />
        </div>
        <div className='flex flex-col my-2'>
            <p className='font-bold text-zinc-400'>Email</p>
            <input  onChange={(e)=>{
                changeSignUpInput(e)
            }} name='email' type="text" className='border  rounded border-zinc-200' />
        </div>
        <div className='flex flex-col my-2'>
            <p className='font-bold text-zinc-400'>Mobile</p>
            <input  onChange={(e)=>{
                changeSignUpInput(e)
            }}name='mobile' type="text" className='border  rounded border-zinc-200' />
        </div>
        <div className='flex flex-col my-2 relative '>
            <p className='font-bold text-zinc-400'>Password</p>
            <input  onChange={(e)=>{
                changeSignUpInput(e)
            }} name='password' type={showpassword?"text":"password"} className='border  rounded border-zinc-200' />
            <div className='absolute right-2 top-7 '>
                {
                showpassword?(
                   
                        <FaEye onClick={()=>{
                            setShowpassword(!showpassword)
                        }}></FaEye>
                    
                ):
                (
                    
                        <GoEyeClosed  onClick={()=>{
                            setShowpassword(!showpassword)
                        }}/>

                    
                )
            }
            </div>
        </div>
        <div >
            <p className='font-bold text-zinc-400'>Role</p>
            <div className='  flex justify-between  text-center items-center'>
                <div onClick={()=>{
                    setbg("user")
                }} className={`${bg=="user"&&`bg-orange-500 text-white font-bold`}   border-orange-500 border w-1/4 h-8 rounded flex items-center justify-center duration-500 text-orange-500 font-bold`} >user</div>
                 <div onClick={()=>{
                    setbg("owner")
                }}className={`${bg=="owner"&&`bg-orange-500 text-white font-bold`}   border-orange-500 border w-1/4 h-8 rounded flex items-center justify-center duration-500 text-orange-500 font-bold`} >owner</div>
                  <div onClick={()=>{
                    setbg("delivery")
                }} className={`${bg=="delivery"&&`bg-orange-500 text-white font-bold`} border-orange-500  border w-1/4 h-8 rounded flex items-center justify-center duration-500 text-orange-500 font-bold`} >delivery boy</div>
            </div>
        </div>
        <div className='text-red-500 flex justify-center items-center'>
            
                {err}
            
        </div>
        <div className='mt-5 flex items-center justify-center'>
            <button onClick={submitSignUp} className='w-full rounded py-1 bg-orange-500 text-white font-bold'>Signup</button>
        </div>
        <div className='mt-4 flex items-center justify-center'>
            <button onClick={handleGoogleAuth}  className='w-full  py-1 bg-white border border-zinc-300 rounded font-bold flex justify-center items-center gap-3'>
                <p>Sign up with Google </p>
                <FcGoogle className='size-5'></FcGoogle>
            </button>
        </div>
        <div className='flex justify-center items-center gap-2 mt-2 hover:cursor-pointer'>
            <p>Already have an account?  </p>
            <p onClick={()=>{
                navigate("/signin")
            }} className='text-orange-500'>Sign in !</p>
        </div>
    
        

        </div>
    </div>
  )
}

export default Signup
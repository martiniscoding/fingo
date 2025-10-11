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
import { useDispatch } from 'react-redux'
import { setuserData } from '../redux/userSlice.jsx'

function Signin() {
    const dispatch=useDispatch()

        const[err,setErr]=useState("")
      const navigate= useNavigate()
    const [signup, setSignup]= useState({
       
        email:"",
        password:"",
        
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
            const provider = new GoogleAuthProvider()
            const result = await signInWithPopup(auth,provider)
            const data= await axios.post(`${BACKEND_URL}/api/auth/google-auth`, {
                email:result.user.email,
                
            }, {
                withCredentials:true
            })
            if(data){
                dispatch(setuserData((data.data.findUser)))
                navigate("/")
                toast.success("signed in successgfully ")
            }
        }
        catch(e){
            console.log(`error is comming from handelgoogleauth ${e.message}`)
        }

    }
   
    const submitSignUp= async()=>{
        try{
            console.log(signup.email,signup.password)
            const res = await axios.post(`${BACKEND_URL}/api/auth/signin`, {
               
                email:signup.email,
                password:signup.password,
               
            }, {withCredentials: true})
            dispatch(setuserData(res.data.user))
            navigate("/")
            toast.success("user loginned")
            

        }
        catch(e){
           
            toast.error(e?.response?.data?.msg)
            console.log(`submit sign up ${e.message}`)
        }
    }
    const [showpassword, setShowpassword]= useState(false)
   
  return (
    <div className='bg-[url("/image/auth.bg.jpg")]  bg-cover flex items-center justify-center h-screen w-screen'>

        <div className=' border border-white bg-white shadow-2xl w-1/4  p-5 '>
        <div className=' font-bold text-orange-500 text-xl '>
            Fingo
        </div>
        <div className=''>
            Create your account to get started with delicious food deliveries 
        </div>
        <div className='flex flex-col my-2'>
            <p className='font-bold text-zinc-400'>Email</p>
            <input required onChange={(e)=>{
                changeSignUpInput(e)
            }} name='email' type="text" className='border  rounded border-zinc-200' />
        </div>
        <div className='flex flex-col my-2 relative '>
            <p className='font-bold text-zinc-400'>Password</p>
            <input  required onChange={(e)=>{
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
        <div className='mt-5 flex items-center justify-center'>
            <button onClick={submitSignUp} className='w-full rounded py-1 bg-orange-500 text-white font-bold'>Signin</button>
        </div>
        <div className='mt-4 flex items-center justify-center'>
            <button onClick={handleGoogleAuth}  className='w-full  py-1 bg-white border border-zinc-300 rounded font-bold flex justify-center items-center gap-3'>
                <p>Sign in with Google </p>
                <FcGoogle className='size-5'></FcGoogle>
            </button>
        </div>
        <div className='flex justify-center items-center gap-2 mt-2 hover:cursor-pointer'>
            <p>Dont have an account ? </p>
            <p onClick={()=>{
                navigate("/signup")
            }} className='text-orange-500'>Sign up !</p>
        </div>
        <div onClick={()=>{
            navigate("/reset-password")
        }} className='flex items-center justify-center font-bold hover:text-orange-500 hover:cursor-pointer'>
            Forgot Password ?
        </div>
    
        

        </div>
    </div>
  )
}

export default Signin
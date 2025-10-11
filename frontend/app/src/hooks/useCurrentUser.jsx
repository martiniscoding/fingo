import axios from 'axios'
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setuserData } from '../redux/userSlice'

function useCurrentUser() {
    const dispatch= useDispatch()
  useEffect(()=>{
    const fetchUser = async()=>{
        try{
            const res= await axios.get("http://localhost:8000/api/user/current", {
                withCredentials: true
            })
            console.log(res.data)
            dispatch(setuserData(res.data.findUser))
        }
        catch(e){
            console.log(e.response.data.msg)
        }
    }
    fetchUser()

  }, [])
}

export default useCurrentUser
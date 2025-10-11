import axios from 'axios'
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { setShop } from '../redux/ownerSlice'

function useGetMyShop() {
    const dispatch=useDispatch()
useEffect(()=>{
    const getShop = async()=>{
    const result = await axios.get("http://localhost:8000/api/shop/get-shop",{
        withCredentials:true
    })
    dispatch(setShop(result.data.shop))
    
   }
   getShop()
},[])
}

export default useGetMyShop
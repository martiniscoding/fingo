import axios from 'axios'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setMyOrders } from '../redux/userSlice'

function useGetMyOrders() {
    const dispatch= useDispatch()
    const user=useSelector((state)=>{
        return state.user
    })
 useEffect(()=>{
    try{
        const fetchOrders = async()=>{
        const res = await axios.get("http://localhost:8000/api/order/my-orders",{
            withCredentials:true
        })
        console.log(`my orders are `,res.data)
        dispatch(setMyOrders(res.data.orders))
    }
    fetchOrders()
    }
    catch(e){
        console.log(e?.response?.data)
    }
 },[user.userData])
}

export default useGetMyOrders
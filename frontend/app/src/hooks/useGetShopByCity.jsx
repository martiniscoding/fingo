import axios from 'axios'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setUserCityItems, setUserCityShops } from '../redux/userSlice'

function useGetShopByCity() {
    const dispatch= useDispatch()
    const user = useSelector((state)=>{
        return state.user
    })
    useEffect(()=>{
        const fetchShops = async()=>{
            try{
               const res= await axios.get(`http://localhost:8000/api/shop/get-city-shops/${user.city}`,{
                withCredentials: true 
               }) 
                dispatch(setUserCityShops(res.data.cityShops))
                console.log(res.data)
                console.log(res.data.cityShops.flatMap((shop)=>{
                    return shop.items
                }))
                dispatch(setUserCityItems(res.data.cityShops.flatMap((shop)=>{
                    return shop.items
                })))
            }
            catch(e){
                console.log(`error is comming from getShopByCity ${e?.response?.data?.msg}`)
            }
        }
        fetchShops()
    },[user.city])
}

export default useGetShopByCity
import React, { useEffect } from 'react'
import axios from 'axios'
import { setCity } from '../redux/userSlice'
import { useDispatch, useSelector } from 'react-redux'
import { setAddress, setLocation } from '../redux/mapSlice'
function useGetLocation() {
   const user = useSelector((state)=>{
      return state.user 
   })
   const dispatch = useDispatch()
   useEffect(()=>{
   
        navigator.geolocation.getCurrentPosition(async(position)=>{
           const latitude= position.coords.latitude
           const longitude = position.coords.longitude
           dispatch(setLocation({lat:latitude,long:longitude}))
           
           try{
                const res = await axios.get(`https://api.geoapify.com/v1/geocode/reverse?lat=${latitude}&lon=${longitude}&apiKey=82fcf79cf4a64265866b7679c54a2554`)
                  console.log(`use locatation hook output`,res.data)
                dispatch(setCity(res.data.features[0].properties.city))
                let address=`${res.data.features[0].properties.address_line1} ${res.data.features[0].properties.address_line1}`
                dispatch(setAddress(address)) 
                
           }  
           catch(e){
            console.log(`error is comming from get city ${e.message}`)
           }         
        })
   }, [user.userData])
  
}

export default useGetLocation
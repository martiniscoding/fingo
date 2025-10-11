import { createSlice } from "@reduxjs/toolkit";

const ownerSlice = createSlice({
    name:"owner",
    initialState:{
        myShopData:null,
    },
    reducers:{
        setShop :(state,action)=>{
            state.myShopData=action.payload
        },
        setAddItem:(state,action)=>{
            state.myShopData.items=[...state.myShopData.items,action.payload]
        },
        setAddShop:(state,action)=>{
            state.myShopData=action.payload
        }
    }
})

export const {setShop,setAddItem,setAddShop}= ownerSlice.actions
export default ownerSlice.reducer
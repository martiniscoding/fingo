import { createSlice } from "@reduxjs/toolkit"

const userSlice = createSlice({
    name:"user",
    initialState:{
        "userData":null,
        "city":null,
        "otpEmail":null,
        "userCityShops":null,
        "userCityItems":[],
        "cartItems":[],
        "cartCount":0,
        "totalAmount":0,
        "myOrders":null
    },
    reducers:{
        setuserData :(state,action)=>{
            state.userData=action.payload
        },
        setCity :(state,action)=>{
            state.city=action.payload
        },
        setotpEmail:(state,action)=>{
            state.otpEmail=action.payload
        },
        setUserCityShops:(state,action)=>{
            state.userCityShops=action.payload
        },
        setUserCityItems:(state,action)=>{
            state.userCityItems=action.payload
        },
        addToCart:(state,action)=>{
            const cartItem=action.payload
            //console.log(cartItem) working
           if(cartItem.quantity>0){
             const existingItem=state.cartItems.find((i)=>{
                return i.id==cartItem.id
            })
            if(existingItem){
                existingItem.quantity=existingItem.quantity+cartItem.quantity
            }
            else{
                state.cartItems.push(action.payload)
            }
           }
           state.totalAmount=state.cartItems.reduce((sum,i)=>sum+i.price*i.quantity,0)
            console.log(state.cartItems)
            
        },
        updateQuantity: (state,action)=>{
            const {id,quantity}= action.payload
            const item=state.cartItems.find(i=>i.id==id)
            if(item){
                item.quantity=quantity
            }
            state.totalAmount=state.cartItems.reduce((sum,i)=>sum+i.price*i.quantity,0)
        },
        removeItem : (state,action)=>{
            const {id}=action.payload
            state.cartItems=state.cartItems.filter((i)=>{
                return i.id!=id
            })
            state.totalAmount=state.cartItems.reduce((sum,i)=>sum+i.price*i.quantity,0)
        },
        setMyOrders:(state,action)=>{
            state.myOrders=action.payload
        },
        addOrder:(state,action)=>{
            state.myOrders=[action.payload,...state.myOrders]
        }
       
    }

})
export const {setuserData , setCity,setotpEmail,setUserCityItems,setUserCityShops,addToCart,updateQuantity,removeItem,setMyOrders,addOrder}= userSlice.actions
export default userSlice.reducer

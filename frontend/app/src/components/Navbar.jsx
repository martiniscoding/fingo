import React, { useState } from "react";
import { FaPlus, FaSearch, FaShoppingCart } from "react-icons/fa";
import { CiLocationOn } from "react-icons/ci";
import { BiSolidOffer } from "react-icons/bi";
import { FaLocationDot } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { FaClipboardList } from "react-icons/fa6";
import { setuserData } from "../redux/userSlice";
import { useNavigate } from "react-router-dom";
function Navbar() {
  const dispatch = useDispatch();
  const [showinfo, setshowinfo] = useState(false);
  const navigate=useNavigate()
  const user = useSelector((state) => {
    return state.user;
  });

  const Logout = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/auth/logout", {
        withCredentials: true,
      });
      dispatch(setuserData(null));
    } catch (e) {
      console.log(`error is comming from logout ${e.message}`);
    }
  };
  return (
      <div className="flex py-5   ">
        <div className="px-10  flex items-center  gap-5  w-1/2  ">
          <div className=" text-orange-400 font-bold text-2xl">
            Fingo
          </div>
          {user.userData.role == "owner" && (
            <div className="flex gap-2 items-center  ">
              <div className=" bg-orange-400 px-4 py-1 rounded-xl flex items-center ">
                <FaPlus className="text-white"></FaPlus>
                <div className="text-white font-bold max-w-max" onClick={()=>{
                  navigate("/add-item")
                }}>Add_food_item</div>
              </div>
              <div className="relative bg-orange-400 px-4 py-1 rounded-xl flex items-center">
                <FaClipboardList className="text-white"></FaClipboardList>
                <div className="text-white font-bold">My_Orders</div>
                <div className="text-white font-bold absolute bottom-5 right-0 rounded-full bg-orange-400 px-2 ">0</div>
              </div>
            </div>
          )}

          {user.userData.role == "user" && (
            <div className=" hidden md:block">
              <div className="bg-white rounded  py-3 flex items-center gap-20  shadow shadow-black px-20">
                <div className="ml-3 flex gap-2  items-center justify-center font-bold ">
                  <FaLocationDot className="text-orange-500 size-5 flex items-center justify-center font-bold" />
                  <div className="w-30">{user.city}</div>
                </div>
                <div className=" border-r-2 size-5"></div>
                <div className="flex gap-3 items-center">
                  <FaSearch className="text-orange-500 size-4"></FaSearch>
                  <input
                    type="text"
                    placeholder="search for delicious food"
                    className="text-center border-0 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}{
            user.userData.role=="user" && <div className="relative">
              <p className="text-red-500 text-sm font-bold absolute top-5 ">Offers!</p>
              <BiSolidOffer className="size-7 text-orange-500"></BiSolidOffer>
            </div>
          }
          {
            user.userData.role=="user" &&
            <div className="relative   ">
              
            <p className="absolute  bottom-4 left-4 font-bold text-white bg-orange-500 rounded-full size-5 flex items-center justify-center">
              {user.cartItems.length}
            </p>
            <FaShoppingCart onClick={()=>{
              navigate("/cart")
            }} className="text-orange-500 size-6"></FaShoppingCart>
          </div>
          }

          <div className="flex  relative z-50">
            <div  onClick={() => {
              setshowinfo(!showinfo);
            }}
            className=" bg-orange-500  text-white rounded-full size-10 flex items-center justify-center  ">
              {user.userData.fullName.slice(0, 1)}  </div>
            {showinfo && (
            <div className="shadow-xl hover:cursor-pointer flex flex-col justify-between bg-white absolute top-8 left-9  w-30 h-30 rounded p-2">
              <div className="duration-1000  text-sm  font-bold text-orange-500 hover:bg-orange-500  hover:text-white hover:border ">
                {user.userData.fullName}
              </div>
              <div onClick={()=>{
                navigate("/my-orders")
              }} className="duration-1000 text-sm font-bold hover:text-white hover:bg-orange-500">
                My Orders
              </div>
              <div
                onClick={Logout}
                className="duration-1000 text-sm font-bold hover:text-white hover:bg-orange-500"
              >
                Logout
              </div>
            </div>
          )}
          </div>
          
        </div>
      </div>
    
  );
}

export default Navbar;

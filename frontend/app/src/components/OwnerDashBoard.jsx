import React from "react";
import Navbar from "./Navbar";
import { useSelector } from "react-redux";
import { FaUtensils } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { FaPen } from "react-icons/fa";
import { IoTrashBin } from "react-icons/io5";
function OwnerDashBoard() {
  const navigate = useNavigate();
  const owner = useSelector((state) => {
    return state.owner;
  });
  return (
    <div className="w-full min-h-screen flex flex-col bg-orange-100 items-center  gap-10  ">
      <div className="bg-white w-full flex justify-center shadow-xl   ">
        <Navbar></Navbar>
      </div>
      {owner.myShopData ? (
        <div className="w-screen  flex  flex-col justify-center items-center gap-3  ">
          <div className="pb-3 text-4xl font-black">
            Welcome to{" "}
            <span className="text-orange-500 text-5xl bg-white rounded-xl shadow-xl px-2 ">
              {owner.myShopData.name}
            </span>{" "}
          </div>
          <div className="bg-white  w-[40%] flex flex-col gap-1 rounded-xl shadow-xl">
            <div className="flex flex-col relative">
              <img
                src={owner.myShopData.image}
                alt=""
                className="w-full rounded-xl h-60 "
              />
              <FaPen onClick={()=>{
                navigate("/create-shop")
              }} className="absolute right-5  top-2 text-white bg-orange-500 size-8 rounded p-2"></FaPen>
            </div>
            <div className="flex flex-col gap-1 px-3 pb-4">
              <p className="text-2xl font-bold text-orange-500  w-fit ">
                
                {owner.myShopData.name}
              </p>
              <p className=" flex items-center ">
                <span className="text-xl font-bold">State:</span>
                <span className="text-xl font-semibold "> {owner.myShopData.state}</span>
              </p>
               <p className=" flex items-center ">
                <span className="text-xl font-bold">City:</span>
                <span className="text-xl font-semibold "> {owner.myShopData.city}</span>
              </p>
              <p>
                <span className="text-xl font-bold">Address:</span>{" "}
                {owner.myShopData.address}
              </p>
            </div>
          </div>
          {owner.myShopData.items.length>0 ?(
            <div className="pt-5 w-screen  flex flex-wrap items-center justify-center gap-10  ">
              {
                owner.myShopData.items.map((i)=>{
                  console.log(owner.myShopData.items)
                  return (
                    <div className=" flex  gap-3 bg-white w-1/4 border-orange-200 border-2  rounded-4xl  shadow-xl">
                     
                        <img src={i.image}alt=""  className="h-30 rounded-4xl "/>
                        <div className="w-full  ">
                          <p className="text-xl text-orange-500 font-semibold ">{i.name}</p>
                          <p>Category: <span>category</span></p>
                          <p>Food Type <span>{i.foodtype}</span></p>
                          <div className="mt-4  flex justify-between items-center w-full ">
                            <p className=" font-semibold text-orange-500">${i.price}</p>
                            <div className="px-4  flex items-center gap-2">
                               <FaPen className="text-orange-500"></FaPen>
                               <IoTrashBin className="size-5 text-orange-500"></IoTrashBin>
                            </div>
                          </div>
                        </div>
                      
                    </div>
                  )
                })
              }

            </div>

          ):(
            <div>
              <div className="bg-white  rounded-xl">
            <div className="p-10 flex flex-col justify-center items-center gap-4">
              <FaUtensils className="size-15 text-orange-500 "></FaUtensils>
              <div className="flex flex-col gap-1 items-center justify-center">
                <p className="font-bold">Add Your First Item</p>
                <p className="font-semibold text-gray-500">
                  More than 1lakh+ customers are waiting to eat your delicious food !
                </p>
                <button
                  onClick={() => {
                    navigate("/add-item");
                  }}
                  className="px-5 py-1 bg-orange-500 rounded-2xl text-white font-bold"
                >
                  Add Item
                </button>
              </div>
            </div>
          </div>
            </div>
          )}
        </div>
        
      ) : (
        <div>
          <div className="bg-white  rounded-xl">
            <div className="p-10 flex flex-col justify-center items-center gap-4">
              <FaUtensils className="size-15 text-orange-500 "></FaUtensils>
              <div className="flex flex-col gap-1 items-center justify-center">
                <p className="font-bold">Add Your Restaurant</p>
                <p className="font-semibold text-gray-500">
                  More than 1lakh+ customers are waiting !
                </p>
                <button
                  onClick={() => {
                    navigate("/create-shop");
                  }}
                  className="px-5 py-1 bg-orange-500 rounded-2xl text-white font-bold"
                >
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default OwnerDashBoard;

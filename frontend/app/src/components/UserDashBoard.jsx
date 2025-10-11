import React, { useEffect, useRef, useState } from "react";
import Navbar from "./Navbar";
import { Categories } from "../../Category";
import CategoryCard from "./CategoryCard";
import { FaArrowAltCircleRight } from "react-icons/fa";
import { FaArrowAltCircleLeft } from "react-icons/fa";
import { useSelector } from "react-redux";
import FoodCard from "./FoodCard";

function UserDashBoard() {
  const user = useSelector((state) => {
    return state.user;
  });
  const ScrollRef = useRef();
  const [showLeftScrollButton, setShowLeftScrollButton] = useState(false);
  const [showRightScrollButton, setShowRightScrollButton] = useState(true);
  useEffect(() => {
    if (ScrollRef.current) {
      ScrollRef.current.addEventListener("scroll", () => {
        ScrollRef.current.scrollLeft > 0
          ? setShowLeftScrollButton(true)
          : setShowLeftScrollButton(false);
        ScrollRef.current.scrollLeft + ScrollRef.current.clientWidth ==
        ScrollRef.current.scrollWidth
          ? setShowRightScrollButton(false)
          : setShowRightScrollButton(true);
      });
    }
  }, []);
  const scrollHandler = (ref, direction) => {
    if (ref.current) {
      ref.current.scrollBy({
        left: direction == "left" ? -200 : 200,
        behavior: "smooth",
      });
    }
  };
  const itemsRef= useRef()
  const scrollItems = (direction)=>{
    if(itemsRef.current){
      itemsRef.current.scrollBy({
        left:direction=="left"?-300:300,
        behavior:"smooth"
      })
    }
  }
  let [quantity,setQuantity]=useState(0)
  const increaseCount= ()=>{
    setQuantity(quantity+1)
  }
  return (
    <div className="w-full min-h-screen  gap-5 flex flex-col items-center  bg-orange-100  overflow-y-auto ">
      <div className="shadow-xl w-full flex justify-center bg-white  ">
        <Navbar></Navbar>
      </div>
      <div className="w-[80%] px-30 text-2xl flex flex-col gap-10  ">
        <div className="flex flex-col gap-2">
          <h1 className="font-black text-black ">
            What You Wanna Try {user.userData.fullName} ?
          </h1>

          <div className="flex  gap-10 relative scrollbar-thin ">
            <FaArrowAltCircleLeft
              onClick={() => {
                scrollHandler(ScrollRef, "left");
              }}
              className={`${
                showLeftScrollButton ? "opacity-100" : "opacity-0"
              } z-40  absolute  top-14 text-orange-500 left-1 bg-white rounded-full`}
            ></FaArrowAltCircleLeft>
            <div
              className=" gap-13 w-full flex overflow-x-auto scrollbar-hide "
              ref={ScrollRef}
            >
              {Categories.map((i) => {
                return (
                  <CategoryCard
                    image={i.image}
                    category={i.category}
                  ></CategoryCard>
                );
              })}
            </div>
            <FaArrowAltCircleRight
              onClick={() => {
                scrollHandler(ScrollRef, "right");
              }}
              className={`${
                showRightScrollButton ? "opacity-100" : "opacity-0"
              } z-40  absolute  top-14 text-orange-500 right-1 bg-white rounded-full`}
            ></FaArrowAltCircleRight>
          </div>
          <div className="w-full border-gray-500 border mt-4">

          </div>
        </div>

        <div className=" flex flex-col gap-2">
          <p className="text-2xl font-black text-black">Best Shops in {user.city}</p>
          <div className="gap-5 w-full flex overflow-x-auto scrollbar-hide ">
          {user.userCityShops.map((shop) => {
            return (
              <CategoryCard
                image={shop.image}
                category={shop.name}
              ></CategoryCard>
            );
          })}
        </div>
        <div className="w-full border border-gray-500 mt-4"></div>
        </div>
        
        <div className="flex flex-col gap-2">
          <div className="font-black text-black  ">Try them Now !</div>
          <div className="relative flex ">
            <FaArrowAltCircleLeft onClick={()=>{
              scrollItems("left")
            }} className="absolute left-1 top-25 bg-white text-orange-500 rounded-full"></FaArrowAltCircleLeft>
            <div ref={itemsRef} className="flex gap-5 overflow-x-auto scrollbar-hide ">
            {user.userCityItems.map((item)=>{
              return <FoodCard  id={item._id} name={item.name} image={item.image} price={item.price} shop={item.Shop} ></FoodCard>
            })}
          </div>
          <FaArrowAltCircleRight onClick={()=>{
              scrollItems("right")
            }}  className="absolute right-1 top-25 bg-white text-orange-500 rounded-full"></FaArrowAltCircleRight>
          </div>
           <div className="w-full border-b-gray-500 border mt-4"></div>
        </div>
        
      </div>
    </div>
  );
}

export default UserDashBoard;

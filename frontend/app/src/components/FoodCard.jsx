import React, { useRef, useState } from "react";
import { IoCart } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/userSlice";

function FoodCard(props) {
  const [value, setValue] = useState(0);
  const dispatch = useDispatch();
  const increaseValue = () => {
    setValue(value + 1);
  };
  const decreaseValue = () => {
    if (value > 0) {
      setValue(value - 1);
    }
  };
  const user = useSelector((state)=>{
    return state.user
  })
  
  const [clickRed, setClickRed] = useState(false);
  return (
    <div className="w-70  h-60 shrink-0 rounded-xl  flex flex-col  hover:scale-90 duration-500  ">
      <img
        src={props.image}
        className="w-full h-[60%] rounded-t-xl duration-500"
        alt=""
      />
      <div className="text-sm font-bold bg-white h-full p-3 flex flex-col justify-between rounded-b-xl ">
        <div className="flex flex-col justify-between">
          <div>{props.name}</div>
        </div>
        <div className="w-full  flex justify-between h-1/2 items-center font-semibold">
          <div>${props.price}</div>
          <div className={`w-[40%] h-10      rounded-full flex  justify-between  items-center ${user.cartItems.some(i=>i.id==props.id) && value>0 ?`bg-green-500`:`bg-orange-500`}`}>
            <div className="flex gap-1 bg-white rounded-l-full px-1 h-full items-center w-1/2">
              <button
                onClick={() => {
                  setValue(value - 1);
                }}
              >
                -
              </button>
              <div>{value}</div>
              <button
                onClick={() => {
                  setValue(value + 1);
                }}
              >
                +
              </button>
            </div>
            <IoCart
              onClick={() => {
                dispatch(
                  addToCart({
                    id: props.id,
                    name: props.name,
                    price: props.price,
                    image: props.image,
                    shop:props.shop,
                    quantity: value,
                  })
                )
              }}
              className={` size-7 w-1/2 text-white rounded-r-xl`}
            ></IoCart>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;

import React, { useEffect, useState } from "react";
import { CiTrash } from "react-icons/ci";
import { FaRightToBracket } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "../redux/userSlice";
import { useNavigate } from "react-router-dom";

function Cart() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleIncrease = (id, quantity) => {
    dispatch(updateQuantity({ id, quantity: quantity + 1 }));
  };
  const handleDecrease = (id, quantity) => {
    dispatch(updateQuantity({ id, quantity: quantity - 1 }));
  };

  const user = useSelector((state) => state.user);
  const [totalPrice, setTotalPrice] = useState();

  useEffect(() => {
    if (!user.cartItems) return;
    let total = 0;
    user.cartItems.forEach((i) => {
      total += i.price * i.quantity;
    });
    setTotalPrice(total);
  }, [user.cartItems]);

  return (
    <div className="relative w-screen h-screen overflow-hidden">
  
      <img
        src="./public/image/auth.bg.jpg"
        alt="background"
        className="absolute inset-0 w-full h-full object-cover blur-sm"
      />

  
      <div className="absolute inset-0 bg-black/30"></div>


      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-2xl w-[600px] max-w-[90%]">
          <div className="flex items-center gap-4 pb-4">
            <FaRightToBracket
              onClick={() => navigate(-1)}
              className="size-8 mt-2 hover:text-orange-500 cursor-pointer"
            />
            <div className="font-black text-orange-500 text-4xl">
              Food Cart
            </div>
          </div>

          {user.cartItems.length > 0 ? (
            <div className="flex flex-col items-center gap-3">
              {user.cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white h-25 rounded-2xl flex gap-2 justify-between border-2 w-full pr-2"
                >
                  <div className="flex gap-2 items-center ">
                    <img
                      src={item.image}
                      className="w-24   justify-center h-24 rounded-l-2xl object-cover"
                      alt=""
                    />
                    <div className="pt-2">
                      <p className="font-bold">{item.name}</p>
                      <p className="text-gray-500 font-semibold">
                        {item.quantity} × ${item.price}
                      </p>
                      <p className="font-black text-green-500">
                        ${item.quantity * item.price}
                      </p>
                    </div>
                  </div>
                  <div className="flex pr-3 items-center justify-center font-bold gap-2">
                    <button
                      onClick={() =>
                        item.quantity > 1 &&
                        handleDecrease(item.id, item.quantity)
                      }
                      className="px-2 border rounded hover:bg-gray-200"
                    >
                      -
                    </button>
                    <p>{item.quantity}</p>
                    <button
                      onClick={() => handleIncrease(item.id, item.quantity)}
                      className="px-2 border rounded hover:bg-gray-200"
                    >
                      +
                    </button>
                    <CiTrash
                      onClick={() => dispatch(removeItem({ id: item.id }))}
                      className="text-red-500 size-6 cursor-pointer hover:text-red-700"
                    />
                  </div>
                </div>
              ))}

              <div className="font-bold flex justify-between bg-white w-full border rounded-2xl p-2 pr-6">
                <div>Total Amount</div>
                <div>${totalPrice}</div>
              </div>

              <div className="flex justify-end w-full">
                <button
                  onClick={() => navigate("/checkout")}
                  className="bg-orange-500 px-5 rounded py-2 font-bold text-white hover:bg-orange-700"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          ) : (
            <div className="p-10 text-4xl font-black text-red-500 text-center">
              Your Cart is Empty !!!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Cart;

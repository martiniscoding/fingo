import React from "react";
import { useSelector } from "react-redux";
import { IoCallOutline } from "react-icons/io5";
function OwnerOrderCard(props) {
  const user = useSelector((state) => {
    return state.user;
  });
  return (
    <div className="bg-white flex flex-col  gap-4 w-1/2 px-3 py-1 rounded-xl">
      <div>
        <h1 className="text-xl font-bold">
          Name:{" "}
          <span className="text-md font-semibold"> {props.data.user}</span>
        </h1>
        <p className="text-xl font-bold">
          Email:
          <span className="text-md font-semibold">{props.data.email}</span>
        </p>
        <p className="text-xl font-bold flex gap-1 items-center">
          <span className="size-4"><IoCallOutline className="w-full h-full text-orange-500"></IoCallOutline></span>
          <span className="text-sm font-semibold">{props.data.mobile}</span>
        </p>
      </div>
      <p className="text-xl font-bold">
        Address:{" "}
        <span className="text-sm font-semibold">
          {" "}
          {props.data.address.text}
        </span>
      </p>
      <div className="flex flex-col">
        {props.data.shopOrder.map((order) => {
          return (
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-4   gap-2">
                {order.shopOrderItems.map((item) => {
                  return (
                    <div className="col-span-1 flex flex-col shrink-0 border-2 rounded p-2 items-center">
                      <img
                        src={item.item.image}
                        className="w-40 h-30 rounded "
                        alt=""
                      />
                      <p className="font-bold">{item.name}</p>
                      <p className="text-gray-500">Qnt:{item.quantity}*{item.price}</p>
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-between items-center pb-3 ">
                <p className=" text-red-500 font-bold">Status: <span className="text-black"> {order.status}</span></p>
                <select name="status" id="" className="bg-orange-500 text-white rounded px-2 py-1 font-bold">
                  <option value="pending">pending</option>
                  <option value="preparing">preparing</option>
                  <option value="delivered">delivered</option>
                </select>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default OwnerOrderCard;

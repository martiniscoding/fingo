import axios from "axios";
import React, { useRef, useState } from "react";
import toast from "react-hot-toast";
import { FaUtensils } from "react-icons/fa";
import { MdArrowBack } from "react-icons/md";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setAddShop } from "../redux/ownerSlice";

function CreateEditShop() {
    const navigate=useNavigate()
    const dispatch=useDispatch()
  const [frontendImage, setFrontendImage] = useState(null);
  const [backendImage, setBackendImage] = useState();
  const [item, setItem] = useState({
    name: "",
    state: "",
    city:"",
    address: "",
  });
  const handleImage = (e) => {
    const file = e.target.files[0];
    setBackendImage(file);
    setFrontendImage(URL.createObjectURL(file));
  };

  const handleItem = (e) => {
    setItem((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };
  const formData = new FormData();
  formData.append("name", item.name);
  formData.append("state", item.state);
  formData.append("city", item.city);
  formData.append("address", item.address);
  formData.append("image", backendImage);
  const uploadItem = async()=>{
    try{
      const res = await axios.post("http://localhost:8000/api/shop/create-shop",
        formData,
        {
          withCredentials:true
        }
      )
      dispatch(setAddShop(res.data.shop))
      toast.success(res.data.msg)

    }
    catch(e){
      console.log(`error is comming from upload item ${e.message}`)
      toast.error(e?.respose?.data?.msg)
    }
  }
  return (
    <div className="p-6  bg-[url('./image/auth.bg.jpg')]  w-screen h-screen flex flex-col gap-2 items-center justify-center ">
        <MdArrowBack onClick={()=>{
                navigate(-1)
              }} className="size-15 bg-orange-500  rounded-full text-white "></MdArrowBack>
      <div className="bg-white  py-8  flex flex-col  shadow-4xl shadow-black rounded-xl w-1/4 px-10">
        <div className="flex flex-col gap-1 items-center justify-center">
          <FaUtensils className="size-12 text-orange-500 "></FaUtensils>
          <p className="font-black text-2xl ">Add Shop</p>
        </div>
        <div className="flex flex-col gap-2 py-3 ">
          <div className="w-full ">
            <p className="font-semibold text-gray-500">Name</p>
            <input
              type="text"
              name="name"
              onChange={handleItem}
              className="bg-white border rounded border-gray-300 focus:outine-none w-full "
            />
          </div>
          <div className="w-full">
            <p className="font-semibold text-gray-500">Shop Image</p>
            <input
             
              onChange={handleImage}
              type="file"
              className="bg-white border rounded border-gray-300 focus:outine-none w-full px-3 text-gray-500"
            />
            {frontendImage ? (
              <img
                src={frontendImage}
                className="p-1 border border-white"
                alt=""
              />
            ) : (
              <div className="font-semibold text-red-500 ">
                Your image will appear here{" "}
              </div>
            )}
          </div>
          <div className="w-full">
            <p className="font-semibold text-gray-500">State</p>
            <input
              type="text"
              name="state"
              onChange={handleItem}
              className="bg-white border rounded border-gray-300 focus:outine-none w-full  px-3 text-gray-500 "
            />
          </div>
          <div className="w-full">
            <p className="font-semibold text-gray-500">City</p>
            <input
              type="text"
              name="city"
              onChange={handleItem}
              className="bg-white border rounded border-gray-300 focus:outine-none w-full  px-3 text-gray-500 "
            />
          </div>
          <div className="w-full">
            <p className="font-semibold text-gray-500">Adress</p>
            <input
              type="text"
              name="address"
              onChange={handleItem}
              className="bg-white border rounded border-gray-300 focus:outine-none w-full  px-3 text-gray-500 "
            />
          </div>
          
          <div>
            <button onClick={uploadItem} className="bg-orange-500 w-full rounded py-2 text-white font-bold mt-2">
              Add Item
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateEditShop;

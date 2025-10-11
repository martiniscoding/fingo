import React, { useEffect, useState } from "react";
import { BiSearch } from "react-icons/bi";
import { FaLocationDot } from "react-icons/fa6";
import {
  IoBackspace,
  IoBicycle,
  IoCard,
  IoLocate,
  IoPhonePortrait,
} from "react-icons/io5";
import { MapContainer, Marker, TileLayer, useMap } from "react-leaflet";
import { useDispatch, useSelector } from "react-redux";
import { IoMdArrowBack, IoMdArrowRoundBack } from "react-icons/io";
import "leaflet/dist/leaflet.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { setAddress, setLocation } from "../redux/mapSlice";
import toast from "react-hot-toast";
import { addOrder } from "../redux/userSlice";

function Checkout() {
  const user = useSelector((state) => {
    return state.user;
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const map = useSelector((state) => {
    return state.map;
  });
  const [inputAdress, setAdress] = useState();
  const RecentreMap = ({ Location }) => {
    console.log(`recernte map `, Location.location.lat);
    const mapy = useMap();
    mapy.setView([Location.location.lat, Location.location.long], 16, {
      animate: true,
    });

    return null;
  };
  const getCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;
      const address = await getAdressByLatandLong(latitude, longitude);
      dispatch(setAddress(address));
      setAdress(address);
      dispatch(setLocation({ lat: latitude, long: longitude }));
    });
  };
  const getLocationByAdress = async () => {
    const res = await axios.get(
      `https://api.geoapify.com/v1/geocode/search?text=${encodeURIComponent(
        inputAdress
      )}&apiKey=82fcf79cf4a64265866b7679c54a2554`
    );
    console.log(res);
  };
  const getAdressByLatandLong = async (lat, long) => {
    const res = await axios.get(
      `https://api.geoapify.com/v1/geocode/reverse?lat=${lat}&lon=${long}&apiKey=82fcf79cf4a64265866b7679c54a2554`
    );
    let address =
      res.data.features[0].properties.address_line1 +
      res.data.features[0].properties.address_line2;
    return address;
  };
  const onDragEnd = async (e) => {
    let latitude = e.target._latlng.lat;
    let longitude = e.target._latlng.lng;
    dispatch(
      setLocation({
        lat: latitude,
        long: longitude,
      })
    );
    const address = await getAdressByLatandLong(latitude, longitude);

    dispatch(setAddress(address));
    setAdress(address);
  };
  useEffect(() => {
    setAdress(map.address);
  }, [map.address]);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const placeOrder = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8000/api/order/place-order",
        {
          cartItems: user.cartItems,
          modeOfPayment: paymentMethod,
          deliveryAddress: {
            address: inputAdress,
            lat: map.location.lat,
            long: map.location.long,
          },
          totalAmount: user.totalAmount,
        },
        {
          withCredentials: true,
        }
      );
      toast.success(res.data.msg);
      navigate("/order-placed")
      dispatch(addOrder(res.data.order))
      
    } catch (e) {
      toast(e?.response?.data?.msg);
    }
  };
  return (
    <div className="w-screen h-screen relative">
      <img
        src="./public/image/auth.bg.jpg"
        className="w-full h-full inset-0 blur-sm absolute"
        alt=""
      />
      <div className="absolute inset-0 bg-black/30"></div>
      <div className="w-screen h-screen bg-orange-100 flex flex-col items-center p-10  ">
        <div className="bg-white p-4 w-1/2 h-[95%] flex flex-col gap-2 rounded-xl z-10 ">
          <div className="flex flex-col gap-6">
            <div className="flex  items-center gap-3 ">
              <IoMdArrowBack
                onClick={() => {
                  navigate(-1);
                }}
                className="size-6 text-orange-500"
              ></IoMdArrowBack>
              <p className="font-bold text-xl">Checkout</p>
            </div>
            <div className="flex gap-3 items-center">
              <FaLocationDot className="size-5 text-orange-500"></FaLocationDot>
              <p className="font-semibold">Delivery Location</p>
            </div>
          </div>
          <div className="flex w-full items-center gap-5">
            <input
              type="text"
              className="w-[95%] border border-gray-500 rounded"
              value={inputAdress}
              onChange={(e) => {
                setAddress(e.target.value);
              }}
            />
            <div className="flex  gap-1">
              <BiSearch
                onClick={getLocationByAdress}
                className=" rounded size-7 bg-orange-500 text-white p-1"
              ></BiSearch>
              <IoLocate
                onClick={getCurrentLocation}
                className="rounded size-7 bg-blue-500 text-white p-1"
              ></IoLocate>
            </div>
          </div>
          <div className="h-[30%] border border-black ">
            <MapContainer
              className="w-full h-full "
              zoom={16}
              center={[map?.location.lat, map?.location.long]}
            >
              <RecentreMap Location={map} />
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker
                draggable
                eventHandlers={{ dragend: onDragEnd }}
                position={[map?.location.lat, map?.location.long]}
              ></Marker>
            </MapContainer>
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-xl font-bold ">Payment Method</p>
            <div className=" md:flex w-full justify-between gap-2">
              <div
                 onClick={() => {
                    setPaymentMethod("cod");
                  }} className={`w-1/2 border border-orange-200 ${
                  paymentMethod == "cod" ? `bg-orange-400` : `bg-white`
                } hover:border-orange-800  p-1 flex gap-5 px-4 items-center py-3 hover:bg-orange-400 rounded-xl`}
              >
                <span className="size-10 rounded-full bg-green-200 flex items-center justify-center">
                  <IoBicycle className="text-xl"></IoBicycle>
                </span>
                <div
                 
                >
                  <p className="font-bold">Cash On Delivery</p>
                  <p className="text-sm text-gray-500">
                    Pay only when your food arrives{" "}
                  </p>
                </div>
              </div>
              <div
                onClick={() => {
                  setPaymentMethod("online");
                }}
                className={`w-1/2 border border-orange-200 ${
                  paymentMethod == "online" ? `bg-orange-400` : `bg-white`
                } hover:border-orange-600  p-1 flex gap-5 px-4 items-center py-3 hover:bg-orange-400 rounded-xl`}
              >
                <div className="flex items-center gap-2 ">
                  <span className="size-10 flex items-center justify-center bg-red-200 rounded-full ">
                    <IoCard className=" text-red-500 "></IoCard>
                  </span>
                  <span className="size-10 bg-blue-200 rounded-full flex items-center justify-center">
                    <IoPhonePortrait className="text-blue-500 "></IoPhonePortrait>
                  </span>
                </div>
                <div>
                  <p className="font-bold">UPI/CREDIT/DEBIT CARD</p>
                  <p className="text-sm text-gray-500">
                    Pay through your card or wallet{" "}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2 h-[25%]  ">
            <p className="font-semibold">Order Summary</p>
            <div
              type="text"
              className="w-full h-[90%] border rounded-xl relative "
            >
              <div className="py-2 px-2">
                {user.cartItems.map((item) => {
                  return (
                    <div className="flex items-center justify-between w-full border-b border-gray-500 ">
                      <div>
                        <span className="font-bold">{item.name}</span> x{" "}
                        <span className="text-gray-500">{item.quantity}</span>
                      </div>
                      <div>${item.price * item.quantity}</div>
                    </div>
                  );
                })}
                <div className="flex justify-between absolute w-full pr-3 bottom-0">
                  <div className="text-xl text-orange-500 font-bold">
                    Subtotal
                  </div>
                  <div className="font-bold">${user.totalAmount}</div>
                </div>
              </div>
            </div>
          </div>
          <button
            onClick={placeOrder}
            className="w-full py-2 text-white font-bold bg-orange-500 rounded-xl hover:bg-orange-800 transition-transform duration-500"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}

export default Checkout;

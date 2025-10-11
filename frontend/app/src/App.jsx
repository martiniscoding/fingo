import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Signup from "./pages/Signup";
import Signin from "./pages/Signin";
import { Toaster } from "react-hot-toast";
import useCurrentUser from "./hooks/useCurrentUser";
import { useSelector } from "react-redux";
import Home from "./pages/Home";
import useGetLocation from "./hooks/useGetLocation";
import useGetMyShop from "./hooks/useGetMyShop";
import ResetPassword from "./pages/ResetPassword";
import ChangePassword from "./pages/ChangePassword";
import CreateEditItem from "./pages/CreateEditITEM";
import CreateEditShop from "./pages/CreateEditShop";
import useGetShopByCity from "./hooks/useGetShopByCity";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderPlaced from "./pages/OrderPlaced";
import useGetMyOrders from "./hooks/useGetMyOrders";
import MyOrders from "./pages/MyOrders";
export const BACKEND_URL = "http://localhost:8000";
function App() {
  const user = useSelector((state) => {
    return state.user;
  });
  useCurrentUser()
  useGetLocation()
  useGetMyShop()
  useGetShopByCity()
  useGetMyOrders()
  return (
    <div>
      <Toaster></Toaster>
      <Routes>
        <Route path="/signup" element={<Signup></Signup>}></Route>
        <Route path="/signin" element={<Signin></Signin>}></Route>
        <Route
          path="/"
          element={user.userData ? <Home /> : <Navigate to="/signin" />}
        ></Route>
        <Route
          path="/reset-password"
          element={<ResetPassword></ResetPassword>}
        ></Route>
        <Route
          path="/change-password"
          element={<ChangePassword></ChangePassword>}
        ></Route>
        <Route
          path="/add-item"
          element={
            user.userData ? (
              <CreateEditItem />
            ) : (
              <Navigate to="/signin"></Navigate>
            )
          }
        ></Route>
        <Route path="/create-shop" element={<CreateEditShop />}></Route>
        <Route path="/cart" element={user.userData?<Cart/>:<Navigate to="/signin"></Navigate>}></Route>
        <Route path="/checkout" element={user.userData?<Checkout/>:<Navigate to="/signin"></Navigate>}></Route>
        <Route path="/order-placed" element={<OrderPlaced/>}></Route>
        <Route path="/my-orders" element={user.userData?<MyOrders/>:<Navigate to="/signin"></Navigate>}></Route>
      </Routes>
    </div>
  );
}

export default App;

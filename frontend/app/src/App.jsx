import React from "react";
import { Route, Routes } from "react-router-dom";
import Signup from "./pages/Signup";
import Signin from "./pages/Signin";
import { Toaster } from "react-hot-toast";
export const BACKEND_URL="http://localhost:8000"
function App() {
  return (
    <div>
      <Toaster></Toaster>
      <Routes>
        <Route path="/signup" element={<Signup></Signup>}></Route>
        <Route path="/signin" element={<Signin></Signin>}></Route>
      </Routes>
    </div>
  );
}

export default App;

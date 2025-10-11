import express from "express"
import { googleAuth, matchOtp, ResetPassword, sendOtp, signin, signOut, signup } from "../controllers/auth.controller.js"
import { authMid } from "../middleware/AuthMid.js"
export const authRouter= express.Router()

authRouter.post("/signup", signup)
authRouter.post("/signin", signin)
authRouter.get("/logout", signOut)
authRouter.post("/google-auth", googleAuth)
authRouter.post("/send-otp", sendOtp)
authRouter.post("/match-otp",matchOtp )
authRouter.post("/reset-password",ResetPassword)
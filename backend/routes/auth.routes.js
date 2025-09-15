import express from "express"
import { googleAuth, signin, signOut, signup } from "../controllers/auth.controller.js"
export const authRouter= express.Router()

authRouter.post("/signup", signup)
authRouter.post("signin", signin)
authRouter.post("/singout", signOut)
authRouter.post("/google-auth", googleAuth)
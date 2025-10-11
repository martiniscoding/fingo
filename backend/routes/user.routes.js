import express from "express"
import { getUser } from "../controllers/user.controller.js"
import { authMid } from "../middleware/AuthMid.js"
const app = express()
export const userRouter= express.Router()

userRouter.get("/current",authMid, getUser)
import express from "express"
import { authMid } from "../middleware/AuthMid.js"
import { getMyOrder, placeOrder } from "../controllers/order.controller.js"

export const orderRouter = express.Router()


orderRouter.post("/place-order",authMid,placeOrder)
orderRouter.get("/my-orders",authMid,getMyOrder)
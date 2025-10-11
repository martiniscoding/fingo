import express from "express"
import { createShop, getCityShop, getShop } from "../controllers/shop.controller.js"
import { uploadOnMulter } from "../middleware/Multer.js"
import { authMid } from "../middleware/AuthMid.js"
import { addItem } from "../controllers/item.controller.js"

export const shopRouter= express.Router()
shopRouter.get("/get-shop", authMid,getShop)
shopRouter.post("/create-shop",authMid, uploadOnMulter.single("image"), createShop)
shopRouter.post("/add-item", authMid, addItem)
shopRouter.get("/get-city-shops/:city",getCityShop)
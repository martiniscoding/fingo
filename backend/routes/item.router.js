import express from "express"
import { authMid } from "../middleware/AuthMid.js"
import { addItem, EditItem, getAllItems } from "../controllers/item.controller.js"
import multer from "multer"
import { uploadOnMulter } from "../middleware/Multer.js"
export const itemRouter = express.Router()

itemRouter.get("/get-items", authMid,getAllItems)
itemRouter.post("/add-item", authMid, uploadOnMulter.single("image"), addItem)
itemRouter.put("/edit-item", authMid,uploadOnMulter.single("image"),EditItem)


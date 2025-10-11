import dotenv from "dotenv"
dotenv.config()
import express from "express"
import { connectToDb } from "./db.js"
import { authRouter } from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"
import cors from "cors"
import { userRouter } from "./routes/user.routes.js"
import { shopRouter } from "./routes/shop.routes.js"
import { itemRouter } from "./routes/item.router.js"
import { orderRouter } from "./routes/order.routes.js"
const app = express()
app.use(express.json())
app.use(cors({
    origin:"http://localhost:5173",
    credentials: true
}))

app.use(cookieParser())

app.use("/api/auth", authRouter)
app.use("/api/user", userRouter)
app.use('/api/shop', shopRouter)
app.use("/api/item", itemRouter)
app.use("/api/order", orderRouter)
const PORT= process.env.PORT
app.listen(PORT, ()=>{
    connectToDb()
    console.log(`server started at ${PORT}`)
})
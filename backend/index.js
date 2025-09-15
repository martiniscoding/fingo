import dotenv from "dotenv"
dotenv.config()
import express from "express"
import { connectToDb } from "./db.js"
import { authRouter } from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"
import cors from "cors"
const app = express()
app.use(cors({
    origin:"http://localhost:5173",
    credentials: true
}))
app.use(express.json())
app.use(cookieParser())

app.use("/api/auth", authRouter)


const PORT= process.env.PORT
app.listen(PORT, ()=>{
    connectToDb()
    console.log(`server started at ${PORT}`)
})
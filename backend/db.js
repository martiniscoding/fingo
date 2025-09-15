import mongoose from "mongoose";

export const connectToDb = async()=>{
    try{
        const ans = await mongoose.connect(process.env.MONGO_URL)
    
            console.log(`connected to database`)
        
        
    }
    catch(e){
        console.log(`error is comming from connect Database ${e.message}`)
    }
}
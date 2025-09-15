import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    fullName:{
        required: true,
        type: String,
        unique: true
    },
    email:{
        required: true,
        type: String,
        unique: true
    },
    password:{
        type: String,
    },
    mobile:{
        required: true,
        type: String,
    },
    role:{
        type : String,
        enum:["user", "owner","deliveryBoy"],
        required:true
    }

}, {timestamps: true})

export const User =  mongoose.model("User", userSchema)
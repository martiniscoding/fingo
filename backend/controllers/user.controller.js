import { User } from "../models/user.model.js"

export const getUser = async(req,res)=>{
    try{
        const userId= req.userid
        if(!userId){
            return res.status(400).json({
                msg:"no id given"
            })
        }
        const findUser = await User.findById(userId)
        if(!findUser){
            return res.status(400).json({
                msg:"no user found"
            })
        }
        res.status(200).json({
            findUser
        })
    }
    catch(e){
        console.log(`eror is comming from getuser ${e.message}`)
    }
}
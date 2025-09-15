import jwt from "jsonwebtoken"
export const generateToken = async(userId)=>{
    try{
        const token = jwt.sign({
        userId:userId
    }, process.env.KEY, {
        expiresIn:"7d"
    })
    console.log(`token is ${token}`)
    return token
    
    }
    catch(e){
        console.log(`error is comming from token generation ${e.message}`)
    }

}
import jwt from "jsonwebtoken"
export const authMid= (req,res,next)=>{
    try{
         const token= req.cookies.token
        
         const decoded = jwt.verify(token, process.env.KEY );
        if(decoded){
            req.userid=decoded.userId
            next()
        }
    }
    catch(e){
        console.log(`aut mid error ${e.message}`)
        
        return res.status(400).json({
                msg:"auth mid ware failed "
            })
      
    }
}
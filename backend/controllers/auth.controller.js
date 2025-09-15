import { success } from "zod";
import { signupZod } from "../zod/auth.zod.js";
import { User } from "../models/user.model.js";
import { generateToken } from "../utils/token.js";
import bcrypt from "bcryptjs";

export const signup = async (req, res) => {
  try {
    const fullName= req.body.fullName
    const password= req.body.password
    const mobile= req.body.mobile
    const role = req.body.role
    const email = req.body.email
    if (!fullName || !email || !password || !mobile) {
      return res.status(401).json({
        msg: "fill all fields",
      });
    }
    const checkInputValidation = signupZod.safeParse(req.body);

    if (!checkInputValidation.success) {
      return res.status(401).json({
        success: false,
        msg: checkInputValidation.error.issues.map((e) => {
          return e.message;
        }),
      });
    }
    const findUser = await User.findOne({
      email: email,
    });
    if (findUser) {
      return res.status(401).json({
        success: false,
        msg: "user already exists",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const createUser = await User.create({
      fullName: fullName,
      email: email,
      password: hashedPassword,
      mobile: mobile,
      role: role,
    });
    if (!createUser) {
      return res.status(401).json({
        success: false,
        msg: "could not create user",
      });
    }
    const token = await generateToken(createUser._id);
    return res
      .cookie("token", token, {
        secure: false,
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .status(201)
      .json({
        success: true,
        msg: "user registered",
        user: createUser,
      });
  } catch (e) {
    console.log(`error is comming from signup ${e.message}`);
  }
};
export const signin = async (req, res) => {
  try {
    const email = req.body.emaik
    const password = req.body.password 
    if (!email || !password) {
      return res.status(401).json({
        msg: "fill all fields",
      });
    }

    const findUser = await User.findOne({
      email: email,
    });
    if (!findUser) {
      return res.status(401).json({
        success: false,
        msg: "user do not exist",
      });
    }

    const checkPassword = await bcrypt.compare(password, findUser.hashedPassword);
    if(!checkPassword){
        return res.status(401).json({
            success:false,
            msg:"wrong password"
        })
    }
    return res.json({
        success: true,
        msg:"login success"
    })

    
  } catch (e) {
    console.log(`error is comming from signup ${e.message}`);
  }
};

export const signOut = async(req,res)=>{
    try{
        res.clearCookie("token")
        return res.status(201).json({
            msg:"logged out sucesfuly"
        })
    }
    catch(e){
        console.log(`error is comming from signout ${e.message}`)
    }
}

export const googleAuth = async(req,res)=>{
  try{
    const {fullName,email,mobile,role}= req.body
    let findUser = await User.findOne({
      email: email
    })
    if(!findUser){
       findUser= await User.create({
        fullName:fullName,
        email:email,
        mobile:mobile,
        role:role
      })
    }
    const token = await generateToken(findUser._id);
    return res.cookie("token", token, {
        secure: false,
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .status(201)
      .json({
        success: true,
        msg: "user registered",
        user: findUser,
      });
  }
  catch(e){
    console.log(`error is comming from google auth ${e.message}`)
  }
}
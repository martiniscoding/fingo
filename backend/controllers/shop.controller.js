import { Shop} from "../models/shop.model.js";
import { uploadOnCloudinary } from "../utils/Cloudinary.js";



export const getShop= async(req,res)=>{

    const ownerId=req.userid
    try{
        const shop= await Shop.findOne({
            owner:ownerId
        }).populate("items")
        if(!shop){
            return res.status(400).json({
                msg:"no shop found"
            })
        }
        return res.status(200).json({
            shop:shop
        })

    }
    catch(e){
        console.log(`error from getshop ${e.message}`)
    }
}

export const createShop = async(req,res)=>{
    try{
        const ownerid= req.userid
        const {name ,state,address,city}=req.body
        if(!name || !state || !address || !city){
            return res.status(400).json({
                msg:"fill all the fields "
            })
        }
        let image ;
        
        if(req.file){
            console.log(`req.file is`, req.file)
            image=await uploadOnCloudinary(req.file.path)
        }
        const searchShop= await Shop.findOne({
            owner:ownerid
        })
        let shop;
        if(!searchShop){
            const shop= await Shop.create({
            name:name,
            owner:req.userid,
            state:state,
            address:address,
            image:image ,
            city:city
        })
        }
        else{
            const shop= await Shop.findOneAndUpdate({
            owner:ownerid
        },{
            name:name ?? searchShop.name,
            state:state?? searchShop.state ,
            city:city??searchShop.city,
            address:address??searchShop.address,
            image:image ?? searchShop.image
        })
        }
        
        return res.status(201).json({
            shop:shop,
            msg:"shop created successfully"
        })
    }
    catch(e){
        console.log(`error is comming from createshop ${e.message}`)
        return res.status(400).json({
            msg:"there was some error in creating shop"
        })
    }
}

export const getCityShop= async(req,res)=>{
    try{
        const city=req.params.city
        const cityShops= await Shop.find({
            city:{$regex:new RegExp(`^${city}$`,"i") }
        }).populate("items")
        if(!cityShops){
            return res.status(400).json({
                msg:"no shop in your city",
            })
        }
        return res.status(200).json({
            cityShops:cityShops
        })
    }
    catch(e){
        console.log(`error is comming from get city shop ${e.message}`)
    }
}

export const editShop = async(req,res)=>{
    try{
        const ownerId=req.userid
        const {name,state,city,address}=req.body
        let image
        if(req.files){
            image= await uploadOnCloudinary(req.file.path)
        }
        const findShop=await Shop.findOne({
            owner:ownerId
        }) 
        if(findShop){
            return res.status(400).json({
                msg:"no shop found"
            })
        }
        const updatedShop= await Shop.findOneAndUpdate({
            owner:ownerId
        },{
            name:name ?? findShop.name,
            state:state?? findShop.state ,
            city:city??findShop.city,
            address:address??findShop.address,
            image:image ?? findShop.image
        })

        return res.status(200).json({
            shop:updatedShop
        })
        
    }
    catch(e){
        console.log(`error is comming from  edit shop ${e.message}`)
    }
}
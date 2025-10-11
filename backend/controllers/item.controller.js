import { Item } from "../models/items.model.js";
import { Shop } from "../models/shop.model.js";
import { uploadOnCloudinary } from "../utils/Cloudinary.js";

export const addItem = async (req, res) => {
  try {
    const {name, price, category, foodtype } = req.body;
    let image;
    if (req.file) {
      image = await uploadOnCloudinary(req.file.path);
    }
    const findShop = await Shop.findOne({
      owner: req.userid,
    });
    if (!findShop) {
      return res.status(400).json({
        success: false,
        msg: "no shop found",
      });
    }
    const createItem = await Item.create({
      name: name,
      category: category,
      price: price,
      foodtype: foodtype,
      Shop: findShop._id,
      image: image,
    });
    findShop.items.push(createItem);
    await findShop.save();
    return res.status(201).json({
      msg:"item addedd succesfully",
      item:createItem
    });
  } catch (e) {
    
    res.status(400).json({
      msg:"could not add item"
    })
  }
};

export const EditItem = async (req, res) => {
  try {
    const itemId = req.params.id;
    const {name, price, category, foodtype } = req.body;
    let image;
    if (req.file) {
      image = await uploadOnCloudinary(req.file.path);
    }
    const updateItem = await Item.findByIdAndUpdate(itemId, {
      name: name,
      price: price,
      category: category,
      foodtype: foodtype,
    });
    res.status(200).json({
        success:false,
        item:updateItem
    })
  } catch (e) {
    console.log(`error is comming from edit item ${e.message}`);
  }
};

export const getAllItems = async(req,res)=>{
  try{
    const items=await Item.findById(req.userid)
   if(items){
     res.status(200).json({
      items:items
    })
   }
   if(!items){
    res.status(400).status({
      msg:"no items found"
    })
   }
  }
  catch(e){
    res.status(400).json({
      msg:"error occured on server "
    })
  }
}
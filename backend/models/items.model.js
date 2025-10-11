import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  image:{
    type:String,
  },
  Shop: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Shop",
    required: true,
  },
  category: {
    enum: ["snacks", "main-course", "soft-drink", "desert"],
   
  },
  price: {
    min: 0,
    type: Number,
    required: true,
  },
  foodtype: {
    type: String,
    enum: ["veg", "non-veg"],
  },
});

export const Item = mongoose.model("Item", itemSchema);

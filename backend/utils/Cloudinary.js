import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
export const uploadOnCloudinary = async (file) => {
  cloudinary.config({
    cloud_name: "dtox39f5c",
    api_key: "843184243961722",
    api_secret: "pmMx8HHGGFnscvZSq3KJ7fx6ip0",
  });

  try {
    const result = await cloudinary.uploader.upload(file, {
      folder: "SHOP_IMAGES",
    });
    fs.unlinkSync(file);
    return result.secure_url;
  } catch (e) {
    fs.unlinkSync(file);
    console.log(`error is comming from cloudniary ${e.message}`);
  }
};

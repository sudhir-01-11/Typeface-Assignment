
import {uploadOnCloudinary} from '../utils/cloudinary.js'
import foodEntry from '../Models/foodEntry.model.js'
import { extractNutritionFromImage } from "../utils/aiNutrition.service.js";

export const createFoodEntry=async (req,res)=>{
    const {userId,mealType,foodName,quantity}=req.body;

    if(!userId){
         return res.status(400).json({
            message:"Invalid User"
        })

    }

    if( !mealType || !foodName || !quantity) {

       return res.status(409).json({
            message:"All fields are necessary"
        })
    }

    const localFilePath=req.file?.path;

    if(!localFilePath) {
       return  res.status(409).json({
            message:"File uploadation to server failed"
        })
    }

    const photoURL=await uploadOnCloudinary(localFilePath);

    if (!photoURL) {
        return res.status(500).json({  message: "Image upload failed" });
      }


    let nutritionData = {};
    if (photoURL && calories === undefined) {
      nutritionData = await extractNutritionFromImage({
        imageUrl: photoURL,
        foodName,
        quantity,
        unit,
      });
    } else {
      nutritionData = {
        calories: Number(req.body.calories),
        proteinGrams: Number(req.body.proteinGrams || 0),
        carbsGrams: Number(req.body.carbsGrams || 0),
        fatGrams: Number(req.body.fatGrams || 0),
      };
    }

    try {
        const entry = await foodEntry.create({
      userId,
      mealType,
      foodName,
      quantity: Number(quantity),
      unit,
      photo: photoURL,
      loggedDate: loggedDate || new Date(),
      ...nutritionData,
    });

        return res.status(201).json({ success: true, data: entry });

    } catch (error) {

      return res.status(500).json({ message:"Database entry failed" });

    }


}
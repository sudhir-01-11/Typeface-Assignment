import mongoose from "mongoose";
 const healthGoalSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required: true,
      unique: true,
    },
    dailyCalories: {
      type: Number,
      required: true,
      min: 0,
    },
    proteinGrams: {
      type: Number,
      required: true,
      min: 0,
    },
    carbsGrams: {
      type: Number,
      required: true,
      min: 0,
    },
    fatGrams: {
      type: Number,
      required: true,
      min: 0,
    },
    targetWeightKg: {
      type: Number,
      min: 0,
    }

 },{timestamps:true});

 export const healthGoal=mongoose.model(healthGoal,healthGoalSchema);
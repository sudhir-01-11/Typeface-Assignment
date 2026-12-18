import mongoose from "mongoose";

const foodEntrySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    mealType: {
      type: String,
      enum: ["Breakfast", "Lunch", "Dinner", "Snacks"],
      required: true,
    },
    foodName: {
      type: String,
      required: true,
      trim: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 0,
    },
    photo:{
      type:String,
      required:true
    },
    unit: {
      type: String,
      required: true,
      trim: true, // e.g., "g", "ml", "serving"
    },
    calories: {
      type: Number,
      required: true,
      min: 0,
    },
    // Macronutrients (in grams)
    proteinGrams: {
      type: Number,
      default: 0,
      min: 0,
    },
    carbsGrams: {
      type: Number,
      default: 0,
      min: 0,
    },
    fatGrams: {
      type: Number,
      default: 0,
      min: 0,
    },
    // Micronutrients (standard vitamins & minerals)
    vitaminAMcg: {
      type: Number,
      default: 0,
      min: 0,
    },
    vitaminCMg: {
      type: Number,
      default: 0,
      min: 0,
    },
    vitaminDMcg: {
      type: Number,
      default: 0,
      min: 0,
    },
    calciumMg: {
      type: Number,
      default: 0,
      min: 0,
    },
    ironMg: {
      type: Number,
      default: 0,
      min: 0,
    },
    potassiumMg: {
      type: Number,
      default: 0,
      min: 0,
    },
    sodiumMg: {
      type: Number,
      default: 0,
      min: 0,
    },
    loggedDate: {
      type: Date,
      required: true,
    },
  },
  { timestamps: true }
);

// Compound index for fast date-range filtering, meal-type filtering, and pagination
foodEntrySchema.index({ userId: 1, loggedDate: -1, mealType: 1 });

const foodEntry = mongoose.model("foodEntry", foodEntrySchema);

export default foodEntry;
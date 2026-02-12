import mongoose from "mongoose";

const recipeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",           // reference to User model
      required: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    cookingTime: {
      type: Number,
      required: true,
      min: 1,
    },

    servings: {
      type: Number,
      required: true,
      min: 1,
    },

    difficulty: {
      type: String,
      enum: ["Facile", "Moyen", "Difficile"],
      default: "Moyen",
    },

    ingredients: {
      type: [String],
      required: true,
    },

    instructions: {
      type: String,
      required: true,
    },

    isFavorite: {
      type: Boolean,
      default: false,
    },

    dateAdded: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const Recipe = mongoose.model("Recipe", recipeSchema);

export default Recipe;

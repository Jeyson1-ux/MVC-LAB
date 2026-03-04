import mongoose from "mongoose";

// User schema: hur en user ska se ut i databasen
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true, // Namn måste finnas
    },
    email: {
      type: String,
      required: true,
      unique: true, // Ingen dublett email i databasen
    },
    password: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true, // Skapar createdAt och updatedAt automatiskt
  }
);

// Skapar modellen som kopplas till MongoDB collection
const User = mongoose.model("User", userSchema);

export default User;
import mongoose from "mongoose";
import Product from "../models/product.model.js";
import { generateFakeProducts } from "../utils/fakeData.js";

export const connectDB = async () => {
  const mongoURI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/products_db";

  try {
    await mongoose.connect(mongoURI);
    console.log("MongoDB Connected...");

    const count = await Product.countDocuments();
    if (count === 0) {
      console.log("Seeding database with fake products...");
      const products = generateFakeProducts(10);
      await Product.insertMany(products);
      console.log("Database seeded!");
    }
  } catch (error) {
    console.error("MongoDB Connection Error:", error);
    process.exit(1);
  }
};

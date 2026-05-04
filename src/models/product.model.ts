import mongoose, { Schema, Document } from "mongoose";
import type { IProduct } from "../interfaces/product.interface.js";

export interface IProductModel extends IProduct, Document {}

const ProductSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IProductModel>("Product", ProductSchema);

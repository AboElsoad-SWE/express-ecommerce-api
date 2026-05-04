import Product from "../models/product.model.js";

export class ProductService {
  async getAllProducts() {
    return await Product.find().sort({ createdAt: -1 });
  }

  async getProductById(id: string) {
    return await Product.findById(id);
  }

  async createProduct(productData: any) {
    return await Product.create(productData);
  }

  async updateProduct(id: string, productData: any) {
    return await Product.findByIdAndUpdate(id, productData, { new: true });
  }

  async deleteProduct(id: string) {
    return await Product.findByIdAndDelete(id);
  }
}

export const productService = new ProductService();

import type { Request, Response } from "express";
import { productService } from "../services/product.service.js";

export class ProductController {
  async getAllProducts(req: Request, res: Response) {
    try {
      const products = await productService.getAllProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: "Error fetching products", error });
    }
  }

  async getProductById(req: Request, res: Response) {
    try {
      const product = await productService.getProductById(req.params.id as string);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ message: "Error fetching product", error });
    }
  }

  async createProduct(req: Request, res: Response) {
    try {
      const product = await productService.createProduct(req.body);
      res.status(201).json({ message: "Product created successfully", product });
    } catch (error) {
      res.status(500).json({ message: "Error creating product", error });
    }
  }

  async updateProduct(req: Request, res: Response) {
    try {
      const product = await productService.updateProduct(req.params.id as string, req.body);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json({ message: "Product updated successfully", product });
    } catch (error) {
      res.status(500).json({ message: "Error updating product", error });
    }
  }

  async deleteProduct(req: Request, res: Response) {
    try {
      const product = await productService.deleteProduct(req.params.id as string);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json({ message: "Product deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Error deleting product", error });
    }
  }

  async renderProductsPage(req: Request, res: Response) {
    try {
      const products = await productService.getAllProducts();
      res.render("index", {
        pageTitle: "Our Products",
        description: "Browse our amazing selection of items",
        products: products,
      });
    } catch (error) {
      res.status(500).send("Error rendering products page");
    }
  }

  renderAddProductPage(req: Request, res: Response) {
    res.render("add-product");
  }

  async handleCreateProductForm(req: Request, res: Response) {
    try {
      const { title, price, description } = req.body;
      await productService.createProduct({
        title,
        price: Number(price),
        description
      });
      res.redirect("/");
    } catch (error) {
      res.status(500).send("Error creating product from form");
    }
  }
}

export const productController = new ProductController();

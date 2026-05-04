import express from "express";
import path from "node:path";
import dotenv from "dotenv";
import { productController } from "./controllers/product.controller.js";
import { connectDB } from "./config/db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const mongoURI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/products_db";

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("views", path.join(import.meta.dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(import.meta.dirname, "public")));

// View Routes
app.get("/", (req, res) => productController.renderProductsPage(req, res));
app.get("/add-product", (req, res) => productController.renderAddProductPage(req, res));
app.post("/products/add", (req, res) => productController.handleCreateProductForm(req, res));

// API Routes
app.get("/api/products", (req, res) => productController.getAllProducts(req, res));
app.get("/api/products/:id", (req, res) => productController.getProductById(req, res));
app.post("/api/products", (req, res) => productController.createProduct(req, res));
app.put("/api/products/:id", (req, res) => productController.updateProduct(req, res));
app.delete("/api/products/:id", (req, res) => productController.deleteProduct(req, res));

// Connect to DB and start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
});

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("public"));

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/productDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const productSchema = new mongoose.Schema({
    name: String,
    price: Number,
    quantity: Number
});

const Product = mongoose.model("Product", productSchema);

// CREATE
app.post("/add", async (req, res) => {
    const product = new Product(req.body);
    await product.save();
    res.json({ message: "Product Added" });
});

// READ
app.get("/products", async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

// UPDATE
app.put("/update/:id", async (req, res) => {
    await Product.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Product Updated" });
});

// DELETE
app.delete("/delete/:id", async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product Deleted" });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
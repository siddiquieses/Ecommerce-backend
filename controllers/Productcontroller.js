const Product = require('../models/Productmodel');

// Create product
const createproduct = async (req, res) => {
    try {
        const { name, price, description, category } = req.body;
        const image = req.file ? req.file.filename : "";

        const product = await Product.create({
            name,
            price,
            description,
            category,
            image
        });

        res.status(201).json({ message: "Product created", data: product });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get all products
const getproducts = async (req, res) => {
    try {
        const products = await Product.find().populate('category');
        res.status(200).json({ data: products });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get single product by id
const getproductbyid = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findById(id).populate('category');

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({ data: product });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { createproduct, getproducts, getproductbyid };
// CRUD - creating, retriving,update, delete => GET, POST, PUT, DELETE
const Product = require("../models/products");

// GET Method
exports.getProducts = async (req, res) => {
    try {
        let products = await Product.find();
        // Filter
        if (req.query.category) {
            products = products.filter(
                (p) => p.category.toLowerCase() === req.query.category.toLowerCase()
            )
        }
        // Sort
        if (req.query.sort === "ascending") {
            products.sort((a, b) => a.price - b.price)
        } else if (req.query.sort === "descending") {
            products.sort((a, b) => b.price - a.price)
        }
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// POST Method

exports.addProduct = async (req,res) => {
    try{
        const {name, price, description, category} = req.body;
        const newProduct = new Product({name, price, description, category});
        await newProduct.save();
        res.status(201).json(newProduct);
    }catch(error){
        res.status(400).json({ message: error.message });
    }
}

// UPDATE => id
exports.updateProduct = async (req,res) => {
    try{
    const {id} = req.params;
    const {name, price, description,category} = req.body;

    const updatedProduct = await Product.findByIdAndUpdate(
        id,
        {name,price,description,category},
        {new: true}
    );
    if(!updatedProduct){
        return res.status(404).json({message:"Product not found"})
    }

    res.json(updatedProduct);

    }catch(error){
        res.status(400).json({ message: error.message });
    }
}

// DELETE => id

exports.deleteProduct = async (req,res) => {
    try{
         const {id} =req.params;
         const deletedProduct = await Product.findByIdAndDelete(id);

         if(!deletedProduct){
            return res.status(404).json({message:"Product not found"})
         }

         res.json({message:"Product deleted Successfully"});
    }catch(error){
        res.status(400).json({ message: error.message });
    }
}
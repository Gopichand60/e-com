const Cart = require("../models/cart");
const Product = require("../models/products"); // ✅ FIXED

// Get all items in cart
exports.getCart = async (req, res) => {
  try {
    console.log("=== GET CART REQUEST ===");
    const cartItems = await Cart.find().lean();
    console.log("Found cart items:", cartItems.length);
    
    // If no items, return empty array
    if (!cartItems || cartItems.length === 0) {
      return res.json([]);
    }
    
    // Fetch product details for each cart item
    const itemsWithProducts = [];
    for (const item of cartItems) {
      console.log("Cart item product ref:", item.product);
      const product = await Product.findById(item.product).lean();
      
      if (product) {
        itemsWithProducts.push({
          _id: item._id,
          product: product,
          quantity: item.quantity,
          user: item.user
        });
      } else {
        console.warn("Product not found for ID:", item.product);
      }
    }
    
    console.log("Returning cart with", itemsWithProducts.length, "items");
    res.json(itemsWithProducts);
  } catch (error) {
    console.error("ERROR in getCart:", error.message);
    console.error("ERROR Stack:", error.stack);
    res.status(500).json({ 
      message: error.message,
      error: "Failed to fetch cart"
    });
  }
};

// Add item to cart
exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    console.log("Adding to cart - ProductID:", productId, "Quantity:", quantity);

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      console.error("Product not found:", productId);
      return res.status(404).json({ message: "Product not found" });
    }
    console.log("Product found:", product.name);

    // Check if already in cart
    let cartItem = await Cart.findOne({ product: productId });

    if (cartItem) {
      console.log("Item already in cart, updating quantity");
      cartItem.quantity += quantity || 1;
      await cartItem.save();
      return res.json(cartItem);
    }

    // Add new cart item
    cartItem = await Cart.create({
      product: productId,
      quantity: quantity || 1,
    });
    
    console.log("Item added to cart:", cartItem);
    res.status(201).json(cartItem);
  } catch (error) {
    console.error("Add to cart error:", error.message);
    res.status(400).json({ message: error.message });
  }
};

// Remove from cart
exports.removeFromCart = async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);
    res.json({ message: "Item removed from cart successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update quantity (FIXED VERSION)
exports.updateQuantity = async (req, res) => {
  try {
    const { quantity } = req.body;

    const cartItem = await Cart.findById(req.params.id);
    if (!cartItem) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    cartItem.quantity = quantity;
    await cartItem.save();

    res.json(cartItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
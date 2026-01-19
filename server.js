// server.js
const express = require('express');
const connectDB = require('./db');
require('dotenv').config();
const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/products");
const orderRoutes = require("./routes/orders");
const cors = require("cors");
const app = express();

// Connect to MongoDB
connectDB();
app.use(cors());
// Middleware
app.use(express.json());

// Routes
app.use('/api/auth',authRoutes);
 
app.use('/api/orders',orderRoutes);
app.get("/", (req, res) => {
  res.send("Baroque Backend is running 🚀");
});
app.use("/api/products", productRoutes);
// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

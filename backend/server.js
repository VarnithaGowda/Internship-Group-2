const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const contactRoutes = require("./routes/contactRoutes");

const app = express();
const PORT = 5000;

console.log(" server.js started");

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/contacts", contactRoutes);

// MongoDB connection
mongoose
  .connect("mongodb+srv://varnitha8605_db_user:49bY3fF4mSxHWxKB@mongodb.mgzrtpr.mongodb.net/contactbook")
  .then(() => {
    console.log(" MongoDB Atlas connected");
  })
  .catch((err) => {
    console.error(" MongoDB error:", err);
  });

// 🚀 START SERVER (OUTSIDE mongoose.then)
app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});

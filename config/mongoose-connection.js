const mongoose = require("mongoose");
const config = require("config");

mongoose
  .connect(config.get("MONGODB_URI")) 
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.log("MongoDB connection error:", err);
  });

module.exports = mongoose.connection;

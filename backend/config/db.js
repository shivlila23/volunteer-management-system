// This file connects our app to the MongoDB database.
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected: " + conn.connection.host);
  } catch (error) {
    console.error("MongoDB connection failed: " + error.message);
    process.exit(1); // stop the app because it cannot work without a database
  }
};

module.exports = connectDB;

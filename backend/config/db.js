const mongoose = require("mongoose");

const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI;

  if (!mongoURI) {
    throw new Error("MONGO_URI is missing. Create backend/.env and set MONGO_URI.");
  }

  try {
    mongoose.connection.on("connected", () => {
      console.log("MongoDB connected");
    });

    mongoose.connection.on("error", (err) => {
      console.error("MongoDB runtime error:", err.message);
    });

    mongoose.connection.on("disconnected", () => {
      console.warn("MongoDB disconnected");
    });

    await mongoose.connect(mongoURI);
    return mongoose.connection;
  } catch (error) {
    console.error("MongoDB initial connection failed:", error.message);
    throw error;
  }
};

module.exports = connectDB;

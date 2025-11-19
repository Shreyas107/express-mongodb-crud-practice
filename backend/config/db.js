const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
  } catch (error) {
    console.error(`MongoDb connection Error: ${error}`);
    process.exit(1);
  }
};

module.exports = connectDB;

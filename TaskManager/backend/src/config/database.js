const mongoose = require("mongoose");
const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI
    );
    console.log("mongoose connected");
  } catch {
    console.log("mongoose did not connect");
  }
};
module.exports = connectDb;

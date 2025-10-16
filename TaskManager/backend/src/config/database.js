const mongoose = require("mongoose");
const connectDb = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/taskManager");
    console.log("mongoose connected");
  } catch {
    console.log("mongoose did not connect");
  }
};
module.exports = connectDb;

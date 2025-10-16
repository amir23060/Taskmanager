const mongoose = require("mongoose");
const UserSchema = mongoose.Schema({
  name: { type: String },
  age: { type: Number },
  work: { type: String },
  email: { type: String, required: true },
  password: { type: String, required: true },
  userName: { type: String },
});
module.exports = mongoose.model("User", UserSchema);

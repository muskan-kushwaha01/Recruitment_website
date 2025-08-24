const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, required: true },
  provider: String, // google, local, etc.
});


module.exports = mongoose.model("Userdata", UserSchema);

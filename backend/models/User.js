const { Schema, model } = require('mongoose');
const userSchema = new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, trim: true, lowercase: true },
  password: { type: String, required: true, select: false },
}, { timestamps: true });
module.exports = model('User', userSchema);

const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 100 },
  description: { type: String, required: true, trim: true, maxlength: 1500 },
  type: { type: String, enum: ["LOST", "FOUND"], required: true },
  category: { type: String, required: true, trim: true },
  location: { type: String, required: true, trim: true, maxlength: 120 },
  date: { type: Date, required: true },
  image: { type: String, default: "" },
  status: { type: String, enum: ["ACTIVE", "CLAIMED", "CLOSED"], default: "ACTIVE" },
  postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

itemSchema.index({ title: "text", description: "text", location: "text" });
itemSchema.index({ type: 1, category: 1, status: 1 });

module.exports = mongoose.model("Item", itemSchema);

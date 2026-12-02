const Item = require("../models/Item");
const Claim = require("../models/Claim");

exports.list = async (req, res) => {
  const { q, type, category } = req.query;
  const filter = { status: "ACTIVE" };
  if (["LOST", "FOUND"].includes(type)) filter.type = type;
  if (category) filter.category = category;
  if (q) {
    const safe = String(q).trim().slice(0, 80);
    filter.$or = [
      { title: { $regex: safe.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } },
      { description: { $regex: safe.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } },
      { location: { $regex: safe.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } }
    ];
  }
  const items = await Item.find(filter).populate("postedBy", "name").sort({ createdAt: -1 }).limit(100);
  res.json({ items });
};

exports.myItems = async (req, res) => {
  const items = await Item.find({ postedBy: req.user._id }).populate("postedBy", "name").sort({ createdAt: -1 });
  res.json({ items });
};

exports.create = async (req, res) => {
  const { title, description, type, category, location, date } = req.body;
  if (!title || !description || !type || !category || !location || !date) {
    return res.status(400).json({ message: "Please complete all required fields." });
  }
  if (!["LOST", "FOUND"].includes(type)) return res.status(400).json({ message: "Invalid item type." });
  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) return res.status(400).json({ message: "Please provide a valid date." });

  const item = await Item.create({
    title, description, type, category, location, date: parsedDate,
    image: req.file ? `/uploads/${req.file.filename}` : "",
    postedBy: req.user._id
  });
  await item.populate("postedBy", "name");
  res.status(201).json({ item });
};

exports.getOne = async (req, res) => {
  const item = await Item.findById(req.params.id).populate("postedBy", "name");
  if (!item) return res.status(404).json({ message: "Item not found." });
  res.json({ item });
};

exports.remove = async (req, res) => {
  const item = await Item.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Item not found." });
  if (req.user.role !== "admin" && String(item.postedBy) !== String(req.user._id)) {
    return res.status(403).json({ message: "You can only delete your own listing." });
  }
  await Claim.deleteMany({ item: item._id });
  await item.deleteOne();
  res.json({ message: "Listing deleted." });
};

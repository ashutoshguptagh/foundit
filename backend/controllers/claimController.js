const Claim = require("../models/Claim");
const Item = require("../models/Item");

exports.create = async (req, res) => {
  const { itemId, message } = req.body;
  if (!itemId || !message?.trim()) return res.status(400).json({ message: "Item and claim explanation are required." });
  const item = await Item.findById(itemId);
  if (!item || item.status !== "ACTIVE") return res.status(404).json({ message: "This listing is not available for claims." });
  if (String(item.postedBy) === String(req.user._id)) return res.status(400).json({ message: "You cannot claim your own listing." });

  try {
    const claim = await Claim.create({ item: itemId, claimant: req.user._id, message: message.trim() });
    res.status(201).json({ claim });
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ message: "You have already submitted a claim for this item." });
    throw err;
  }
};

exports.mine = async (req, res) => {
  const claims = await Claim.find({ claimant: req.user._id })
    .populate("item", "title type image status location")
    .sort({ createdAt: -1 });
  res.json({ claims });
};

exports.adminList = async (_req, res) => {
  const claims = await Claim.find()
    .populate("item", "title type image location status")
    .populate("claimant", "name email")
    .sort({ createdAt: -1 });
  res.json({ claims });
};

exports.adminUpdate = async (req, res) => {
  const { status } = req.body;
  if (!["APPROVED", "REJECTED"].includes(status)) return res.status(400).json({ message: "Status must be APPROVED or REJECTED." });
  const claim = await Claim.findById(req.params.id);
  if (!claim) return res.status(404).json({ message: "Claim not found." });
  if (claim.status !== "PENDING") return res.status(409).json({ message: "This claim has already been reviewed." });

  claim.status = status;
  claim.reviewedBy = req.user._id;
  claim.reviewedAt = new Date();
  await claim.save();

  if (status === "APPROVED") {
    await Item.findByIdAndUpdate(claim.item, { status: "CLAIMED" });
    await Claim.updateMany(
      { item: claim.item, _id: { $ne: claim._id }, status: "PENDING" },
      { status: "REJECTED", reviewedBy: req.user._id, reviewedAt: new Date() }
    );
  }
  res.json({ claim });
};

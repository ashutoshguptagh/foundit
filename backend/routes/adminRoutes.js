const router = require("express").Router();
const User = require("../models/User");
const Item = require("../models/Item");
const Claim = require("../models/Claim");
const { protect, adminOnly } = require("../middleware/auth");
const { adminList, adminUpdate } = require("../controllers/claimController");

router.use(protect, adminOnly);
router.get("/summary", async (_req, res) => {
  const [users, items, lost, found, pendingClaims] = await Promise.all([
    User.countDocuments({ role: "student" }),
    Item.countDocuments(),
    Item.countDocuments({ type: "LOST" }),
    Item.countDocuments({ type: "FOUND" }),
    Claim.countDocuments({ status: "PENDING" })
  ]);
  res.json({ users, items, lost, found, pendingClaims });
});
router.get("/users", async (_req, res) => {
  const users = await User.find({ role: "student" }).select("name email createdAt").sort({ createdAt: -1 }).limit(200);
  res.json({ users });
});
router.get("/claims", adminList);
router.patch("/claims/:id", adminUpdate);
router.get("/items", async (_req, res) => {
  const items = await Item.find().populate("postedBy", "name email").sort({ createdAt: -1 }).limit(200);
  res.json({ items });
});
module.exports = router;

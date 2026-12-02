const router = require("express").Router();
const Category = require("../models/Category");
const defaults = ["Electronics", "Accessories", "Bags", "Books", "Clothing", "Documents", "Keys", "Wallet", "Other"];

router.get("/", async (_req, res) => {
  let categories = await Category.find().sort({ name: 1 });
  if (!categories.length) {
    await Category.insertMany(defaults.map(name => ({ name })), { ordered: false }).catch(() => {});
    categories = await Category.find().sort({ name: 1 });
  }
  res.json({ categories: categories.map(c => c.name) });
});
module.exports = router;

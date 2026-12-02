const router = require("express").Router();
const { create, mine } = require("../controllers/claimController");
const { protect } = require("../middleware/auth");

router.post("/", protect, create);
router.get("/my", protect, mine);
module.exports = router;

const router = require("express").Router();
const { list, myItems, create, getOne, remove } = require("../controllers/itemController");
const { protect } = require("../middleware/auth");
const upload = require("../middleware/upload");

router.get("/", list);
router.get("/my", protect, myItems);
router.get("/:id", getOne);
router.post("/", protect, upload.single("image"), create);
router.delete("/:id", protect, remove);
module.exports = router;

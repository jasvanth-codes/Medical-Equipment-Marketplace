const express = require("express");
const router = express.Router();

const {
  getWishlist,
  addWishlist,
} = require("../controllers/wishlistController");

const protect = require("../middleware/authMiddleware");

router.get("/", protect, getWishlist);
router.post("/", protect, addWishlist);

module.exports = router;

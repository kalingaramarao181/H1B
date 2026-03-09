const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload");
const {
  createAd,
  updateAd,
  deleteAd,
  getAllAds,
  getAdsByCategory,
  getAdsByUser,
} = require("../controllers/adController");

// Routes
router.post("/", upload.single("image"), createAd);
router.put("/:id", upload.single("image"), updateAd);
router.delete("/:id", deleteAd);
router.get("/all/filters", getAllAds);
router.get("/category/:category_id", getAdsByCategory);
router.get("/users/:user_id", getAdsByUser);

module.exports = router;

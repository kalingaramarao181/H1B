const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload");
const {
  fetchCategories,
  addCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/categoryController");

// CRUD Routes
router.get("/", fetchCategories);
router.post("/", upload.single("icon"), addCategory);
router.put("/:id", upload.single("icon"), updateCategory);
router.delete("/:id", deleteCategory);

module.exports = router;

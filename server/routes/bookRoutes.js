const express = require("express");
const router = express.Router();
const { protect, admin } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
  addBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
} = require("../controllers/bookController");

// Public routes
router.get("/", getAllBooks);
router.get("/:id", getBookById);

// Admin routes
router.post("/", protect, admin, upload.single("coverImage"), addBook); // <-- image upload
router.put("/:id", protect, admin, upload.single("coverImage"), updateBook);
router.delete("/:id", protect, admin, deleteBook);

module.exports = router;

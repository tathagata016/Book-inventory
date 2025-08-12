const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  author: {
    type: String,
    required: true,
  },
  // isbn: {
  //   type: String,
  // },
  publicationDate: {
    type: Date,
    required: true,
  },
  quantity: {
    type: Number,
    default: 1,
  },
  genre: {
    type: String,
    required: true,
  },
  imageUrl: {
    type: String, // Cloudinary URL will go here
    default: "",
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model("Book", bookSchema);

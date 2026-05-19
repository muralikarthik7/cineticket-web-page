const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema({
  title: String,
  description: String,
  poster: String,
  duration: Number,
  showtimes: [String],
  price: Number
});

module.exports = mongoose.model("Movie", movieSchema);

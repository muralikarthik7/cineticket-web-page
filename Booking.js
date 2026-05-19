const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  movieId: mongoose.Schema.Types.ObjectId,
  showtime: String,
  seats: Number,
  bookingDate: Date
});

module.exports = mongoose.model("Booking", bookingSchema);

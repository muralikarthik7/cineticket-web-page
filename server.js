const express = require("express");
const session = require("express-session");
const mongoose = require("mongoose");
const path = require("path");

// MODELS
const User = require("./User");
const Movie = require("./Movie");
const Booking = require("./Booking");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// session setup
app.use(
  session({
    secret: "secret-key",
    resave: false,
    saveUninitialized: true
  })
);

// Serve static files
app.use(express.static(__dirname));

// Connect DB
mongoose.connect("mongodb://127.0.0.1:27017/cineticket");

// =========================
// HOME + AUTH ROUTES
// =========================

// Home
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

// Login page
app.get("/login", (req, res) => {
  res.sendFile(__dirname + "/login.html");
});

// Login POST
app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username, password });
  if (!user) return res.send("Invalid login");

  req.session.user = user;

  // redirect to intended page if exists
  const redirectPage = req.session.redirectTo || "/movies";
  req.session.redirectTo = null;

  res.redirect(redirectPage);
});

// Register page
app.get("/register", (req, res) => {
  res.sendFile(__dirname + "/register.html");
});

// Register POST
app.post("/register", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.redirect("/login");
});

// Logout
app.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.redirect("/");
  });
});

// =========================
// MOVIE ROUTES
// =========================

// Movies page
app.get("/movies", (req, res) => {
  res.sendFile(__dirname + "/movies.html");
});

// API: Get all movies
app.get("/api/movies", async (req, res) => {
  const movies = await Movie.find({});
  res.json(movies);
});

// Movie details page
app.get("/movie/:id", (req, res) => {
  res.sendFile(__dirname + "/movieDetails.html");
});

// API: Get one movie
app.get("/api/movie/:id", async (req, res) => {
  const movie = await Movie.findById(req.params.id);
  res.json(movie);
});

// =========================
// BOOKING ROUTES
// =========================

// Book tickets
app.post("/book", async (req, res) => {
  if (!req.session.user) {
    req.session.redirectTo = "/history";
    return res.redirect("/login");
  }

  const booking = new Booking({
    userId: req.session.user._id,
    movieId: req.body.movieId,
    showtime: req.body.showtime,
    seats: req.body.seats,
    bookingDate: new Date()
  });

  await booking.save();
  res.redirect("/history");
});

// Booking history page
app.get("/history", (req, res) => {
  if (!req.session.user) {
    req.session.redirectTo = "/history";
    return res.redirect("/login");
  }
  res.sendFile(__dirname + "/history.html");
});

// API: User’s booking history
app.get("/api/history", async (req, res) => {
  if (!req.session.user) return res.json([]);

  const bookings = await Booking.find({ userId: req.session.user._id });
  res.json(bookings);
});

// =========================
// START SERVER
// =========================

app.listen(8080, () =>
  console.log("Server running at http://localhost:8080")
);

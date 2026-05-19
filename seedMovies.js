const mongoose = require("mongoose");
const Movie = require("./Movie");

mongoose.connect("mongodb://127.0.0.1:27017/cineticket")
  .then(async () => {
    console.log("Connected to DB");

    await Movie.deleteMany({}); // Clear any old movies

    await Movie.insertMany([
      {
        title: "RRR",
        description: "Two legendary revolutionaries fight for India's freedom.",
        poster: "/poster1.jpg",
        duration: 182,
        showtimes: ["10:00 AM", "1:30 PM", "6:00 PM"],
        price: 12
      },
      {
        title: "Inception",
        description: "A thief who enters dreams must perform one last job.",
        poster: "/poster2.jpg",
        duration: 148,
        showtimes: ["11:00 AM", "3:00 PM", "8:00 PM"],
        price: 10
      },
      {
        title: "Avengers: Endgame",
        description: "The Avengers assemble once more to undo Thanos' actions.",
        poster: "/poster3.jpg",
        duration: 181,
        showtimes: ["12:00 PM", "4:00 PM", "9:00 PM"],
        price: 15
      },
      {
        title: "Baahubali: The EPIC",
        description: "An orphan destined for greatness discovers his royal heritage and sets out to avenge his father.",
        poster: "/poster4.jpg",
        duration: 159,
        showtimes: ["9:00 AM", "2:00 PM", "7:00 PM"],
        price: 13
      },
      {
        title: "They Call Him OG",
        description: "A feared gangster returns to reclaim power, unleashing chaos in the underworld.",
        poster: "/poster5.jpg",
        duration: 155,
        showtimes: ["12:00 PM", "5:00 PM", "9:30 PM"],
        price: 13
      },
      {
        title: "Salaar: Part 1 – Ceasefire",
        description: "A violent tale of friendship and rebellion, as Deva rises to protect his people.",
        poster: "/poster6.jpg",
        duration: 175,
        showtimes: ["11:15 AM", "4:15 PM", "9:45 PM"],
        price: 14
      }
    ]);

    console.log("Movies inserted successfully!");
    mongoose.connection.close();
  })
  .catch(err => console.log(err));

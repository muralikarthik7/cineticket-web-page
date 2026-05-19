CineTicket – Movie Ticket Reservation System

CineTicket is a simple Node.js web application where users can register, log in, browse movies, view details,
and book tickets. The system stores users, movies, and bookings using MongoDB.


How to Run:
1. Install dependencies

npm install

2. Make sure MongoDB is running

brew services start mongodb-community

3. Start the server

node server.js

4. Open the application

http://localhost:8080


Project Structure: 

Backend (Server):

server.js                     – Main server setup (Express, sessions, MongoDB)

User.js
Movie.js
Booking.js                   – MongoDB (Mongoose) models


Frontend (Browser):

index.html
login.html
register.html                – User-facing pages

movies.html
movieDetails.html
history.html                 – Movie browsing, details, and bookings

styles.css                   – UI styling
movies.js                    – Frontend script (fetch movies, render list)

logo.png
poster1.jpg
poster2.jpg
poster3.jpg                  
poster4.jpg 
poster5.jpg 
poster6.jpg                 – Static images (posters + logo)

Features:

1. User registration and login
2. Session handling
3. Browse available movies
4. View detailed movie information
5. Book movie tickets
6. View booking history
# CineTicket — Movie Ticket Reservation System

A full-stack movie ticket reservation web application built with Node.js, Express.js, and MongoDB. CineTicket allows users to create accounts, authenticate, browse available movies, view movie details, reserve tickets, and review their booking history.

## Overview

CineTicket demonstrates the development of a complete database-backed web application connecting a browser-based frontend with an Express.js server and MongoDB persistence.

The application implements user authentication, session management, movie browsing, ticket reservations, and booking history while organizing application data through MongoDB models.

## Features

- User registration and login
- Session-based authentication
- Browse available movies
- View detailed movie information
- Book movie tickets
- View previous booking history
- Persistent storage for users, movies, and bookings

## Application Flow

User Registration / Login  
↓  
Session Authentication  
↓  
Browse Movies  
↓  
View Movie Details  
↓  
Book Tickets  
↓  
Store Booking in MongoDB  
↓  
View Booking History

## Technology Stack

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- Express Sessions

### Frontend

- HTML
- CSS
- JavaScript
- Fetch API

### Database

MongoDB is used to persist:

- User accounts
- Movie information
- Ticket bookings

## Project Structure

### Backend

`server.js`  
Main application server responsible for Express configuration, sessions, routing, and MongoDB connectivity.

`User.js`  
Mongoose model for user data.

`Movie.js`  
Mongoose model for movie data.

`Booking.js`  
Mongoose model for reservation and booking data.

### Frontend

`index.html`  
Application landing page.

`login.html`  
User login interface.

`register.html`  
User registration interface.

`movies.html`  
Movie browsing interface.

`movieDetails.html`  
Detailed movie information and booking interface.

`history.html`  
User booking-history interface.

`styles.css`  
Application styling.

`movies.js`  
Frontend JavaScript for retrieving and rendering movie data.

### Static Assets

The repository also contains the CineTicket logo and movie poster assets used by the application.

## Running the Application

### 1. Install Dependencies

```bash
npm install

# CineTicket — Movie Ticket Reservation System

A full-stack movie ticket reservation web application built with Node.js, Express.js, and MongoDB. CineTicket allows users to create accounts, log in, browse available movies, view movie details, book tickets, and review their booking history.

## Overview

CineTicket is a database-backed web application designed to demonstrate core full-stack software engineering concepts. The application connects a browser-based frontend with an Express.js backend and MongoDB database to provide persistent user, movie, and booking functionality.

The project implements user authentication, session management, movie browsing, ticket reservations, booking history, asynchronous frontend communication, and persistent data storage.

## Features

- User registration and login
- Session-based authentication
- Browse available movies
- View detailed movie information
- Book movie tickets
- View previous booking history
- Persistent storage for users, movies, and bookings
- Browser-based frontend connected to backend services

## Application Flow

```text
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
```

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

MongoDB is used to persist application data including:

- User accounts
- Movie information
- Ticket bookings

## Project Architecture

```text
Browser / Frontend
        │
        │ HTTP Requests
        ↓
Node.js + Express.js
        │
        ├── Authentication
        ├── Session Management
        ├── Movie Operations
        └── Booking Operations
        │
        ↓
     Mongoose
        │
        ↓
     MongoDB
        │
        ├── Users
        ├── Movies
        └── Bookings
```

## Project Structure

### Backend

`server.js`  
Main application server responsible for Express configuration, routing, session management, and MongoDB connectivity.

`User.js`  
Mongoose model used to manage user account data.

`Movie.js`  
Mongoose model used to manage movie information.

`Booking.js`  
Mongoose model used to store and manage ticket reservations.

### Frontend

`index.html`  
Application landing page.

`login.html`  
User login interface.

`register.html`  
User registration interface.

`movies.html`  
Interface for browsing available movies.

`movieDetails.html`  
Displays detailed movie information and provides ticket-booking functionality.

`history.html`  
Displays a user's previous ticket bookings.

`styles.css`  
Contains the application's interface styling.

`movies.js`  
Frontend JavaScript used to fetch movie information and dynamically render movie data.

### Static Assets

The repository also contains the CineTicket logo and movie poster assets used throughout the application:

```text
logo.png
poster1.jpg
poster2.jpg
poster3.jpg
poster4.jpg
poster5.jpg
poster6.jpg
```

## Running the Application

### 1. Install Dependencies

From the project directory, install the required Node.js packages:

```bash
npm install
```

### 2. Start MongoDB

Make sure MongoDB is running before starting the application.

On macOS with MongoDB installed through Homebrew:

```bash
brew services start mongodb-community
```

If MongoDB is already running on your system, you can skip this step.

### 3. Start the Server

Run:

```bash
node server.js
```

### 4. Open the Application

After the server starts, open the following address in your browser:

```text
http://localhost:8080
```

## Demo

A recorded demonstration of CineTicket is available here:

[Watch CineTicket Demo](https://drive.google.com/file/d/1Hby2joWXrIofyxzGoJLD6_LqnLDgW0-S/view?usp=sharing)

## Source Code

The complete source code for CineTicket is available in this repository:

[CineTicket GitHub Repository](https://github.com/muralikarthik7/cineticket-web-page)

## Key Engineering Concepts

This project applies several software engineering and full-stack development concepts, including:

- Client-server architecture
- REST-style HTTP communication
- Server-side application development
- User authentication
- Session management
- Database modeling
- Persistent data storage
- Asynchronous frontend requests
- Separation of frontend, backend, and database responsibilities

## Project Focus

CineTicket was developed as a full-stack software engineering project focused on connecting frontend interfaces, backend application logic, authentication, session management, and persistent database storage within a complete web application.

The project demonstrates the implementation of an end-to-end application workflow, from user interaction in the browser through server-side processing and MongoDB persistence.

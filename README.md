# Airbnb API 🏠

A lightweight, RESTful API built with **Node.js** , **Express** , and **TypeScript** . This project serves as a simplified backend for an Airbnb-style platform, allowing users to manage property listings and user profiles using in-memory data storage.

## 🚀 Getting Started

### Prerequisites
- Node.js installed (v18+)
- npm installed

### Installation
1. Clone the repository or navigate to the project folder.
2. Install the dependencies:
   ```bash
   npm install
Running the App
Development mode (with auto-reload):
npm run dev
Production mode :
npm start

The server will start at http://localhost:3000

🛠 API Documentation

Users
Method	Endpoint	Description
GET	/users	Retrieve a list of all users
GET	/users/:id	Retrieve a specific user by ID
POST	/users	Register a new user
PUT	/users/:id	Update profile details for a user
DELETE	/users/:id	Remove a user from the system

Listings
Method	Endpoint	Description
GET	/listings	Retrieve all available property listings
GET	/listings/:id	Retrieve details for a specific listing
POST	/listings	Create a new property listing
PUT	/listings/:id	Update details of an existing listing
DELETE	/listings/:id	Remove a listing

📋 Example Payloads
Create a User (POST /users)

{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "username": "janesmith",
  "phone": "+1234567890",
  "role": "guest"
}

Create a Listing (POST /listings)

{
  "title": "Modern City Loft",
  "description": "Stylish loft in the city center.",
  "location": "New York, NY",
  "pricePerNight": 250,
  "guests": 2,
  "type": "apartment",
  "amenities": ["WiFi", "Kitchen", "Gym"],
  "host": "johndoe"
}

🏗 Project Structure
The project follows the standard MVC (Model-View-Controller) pattern:

src/models/ — Data definitions and in-memory arrays.
src/controllers/ — Business logic to handle requests and responses.
src/routes/ — URL endpoint definitions.
src/index.ts — Main entry point and middleware configuration.

🧪 Testing

Use Postman or Insomnia to send requests to http://localhost:3000.
Ensure headers include Content-Type: application/json for POST and PUT requests.

Built as part of the KLAB Node.js Lesson 1 Assignment.

# Contact Management API

A RESTful API built with **Node.js**, **Express.js**, **MongoDB Atlas**, and **JWT Authentication** for managing user contacts.

## Features

* User Registration
* User Login
* JWT Authentication
* Get Current Logged-in User
* Create Contact
* Get All Contacts
* Get Contact By ID
* Update Contact
* Delete Contact
* MongoDB Atlas Integration
* Password Hashing using bcryptjs

## Tech Stack

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT (JSON Web Token)
* bcryptjs
* express-async-handler
* dotenv

## Project Structure

```
mycontacts-backend/
│
├── config/
│   └── dbConnection.js
│
├── controllers/
│   ├── contactController.js
│   └── userController.js
│
├── middleware/
│   ├── errorHandler.js
│   └── validateTokenHandler.js
│
├── models/
│   ├── contactModel.js
│   └── userModel.js
│
├── routes/
│   ├── contactRoute.js
│   └── userRoute.js
│
├── .env
├── server.js
└── package.json
```

## Installation

Clone the repository:

```bash
git clone <your-github-repository-url>
cd mycontacts-backend
```

Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000

CONNECTION_STRING=your_mongodb_connection_string

ACCESS_TOKEN_SECRET=your_jwt_secret
```

## Running the Application

Start the server:

```bash
npm run server
```

or

```bash
nodemon server.js
```

Server runs on:

```txt
http://localhost:5000
```

## API Endpoints

### User Routes

#### Register User

```http
POST /api/users/register
```

Request Body:

```json
{
  "username": "Krish",
  "email": "krish@gmail.com",
  "password": "12345"
}
```

---

#### Login User

```http
POST /api/users/login
```

Request Body:

```json
{
  "email": "krish@gmail.com",
  "password": "12345"
}
```

Returns:

```json
{
  "accessToken": "JWT_TOKEN"
}
```

---

#### Current User

```http
GET /api/users/current
```

Headers:

```txt
Authorization: Bearer <JWT_TOKEN>
```

---

### Contact Routes

#### Create Contact

```http
POST /api/contacts
```

Headers:

```txt
Authorization: Bearer <JWT_TOKEN>
```

Request Body:

```json
{
  "name": "John Doe",
  "email": "john@gmail.com",
  "phone": "9876543210"
}
```

---

#### Get All Contacts

```http
GET /api/contacts
```

---

#### Get Contact By ID

```http
GET /api/contacts/:id
```

---

#### Update Contact

```http
PUT /api/contacts/:id
```

Request Body:

```json
{
  "name": "Updated Name",
  "phone": "9999999999"
}
```

---

#### Delete Contact

```http
DELETE /api/contacts/:id
```

## Authentication Flow

1. Register a new user.
2. Login using email and password.
3. Receive JWT token.
4. Pass the token in the Authorization header.
5. Access protected contact routes.

## Author

Balakrishna S

Backend Developer

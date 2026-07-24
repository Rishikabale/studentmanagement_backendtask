# Student Management Backend

A Node.js + Express + MongoDB backend application implementing Role-Based Authentication, JWT Authorization, CRUD APIs, and real-time communication using Socket.IO.

---

## Features

- JWT Authentication
- Role-Based Authorization
- Admin, Staff, Student Roles
- User CRUD APIs
- MongoDB Atlas
- Socket.IO Real-Time Messaging
- Password Hashing using bcrypt
- Clean Project Structure
- Error Handling

---

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Socket.IO
- bcrypt

---

## Installation

Clone the repository

```bash
git clone <repository-url>
```

Install dependencies

```bash
npm install
```

Create a .env file

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

Start the server

```bash
npm run dev
```

Server starts on

```
http://localhost:5000
```

---

## API Endpoints

### Authentication

POST /api/auth/register

POST /api/auth/login

---

### Users

GET /api/users

GET /api/users/profile

PUT /api/users/:id

DELETE /api/users/:id

---

## Socket.IO

Connect using JWT authentication.

Client sends JWT during the Socket.IO handshake.

Example event

```
message
```

Example payload

```json
{
  "text": "Hello Server"
}
```

---

## Testing

The Postman Collection is included in the project.

Import

```
StudentManagement.postman_collection.json
```

---

## Folder Structure

```
config/
controllers/
middleware/
models/
routes/
sockets/

app.js
server.js
```

---

## Author

Rishika Bale
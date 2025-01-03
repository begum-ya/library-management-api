📚 Library Management System Backend API

Welcome to the Library Management System Backend API! This project provides a RESTful API built with Node.js, Express.js, and Sequelize ORM, using TypeScript. It allows you to manage users, books, and borrowing/returning processes in a library.

🚀 1. Project Overview

This application manages:

📖 Users: List, view, and create library users.

📚 Books: List, view, and create books in the library catalog.

🔄 Borrow/Return Books: Manage the borrowing and returning of books, including user ratings for returned books.

⚙️ 2. Tech Stack

Backend: Node.js, Express.js

Language: TypeScript

Database: MySQL

ORM: Sequelize

Validation: express-validator

Utilities: Lodash

API Testing: Postman

🛠️ 3. Installation

Step 1: Clone the Repository

git clone https://github.com/begum-ya/library-management.git
cd library-management

Step 2: Install Dependencies

npm install

Step 3: Configure Database

Create a PostgreSQL database.

Update src/config/database.ts with your database credentials.

const sequelize = new Sequelize('library_db', 'username', 'password', {
    host: 'localhost',
    dialect: 'postgres',
    logging: false
});

Step 4: Run Migrations

npm run db:migrate

Step 5: Start the Server

npm run dev

Your server will be running at:http://localhost:3000

📑 4. API Documentation

📌 Users

1. Get All Users

Method: GET

Endpoint: /users

Response Example:

[
    { "id": 1, "name": "John Doe" },
    { "id": 2, "name": "Jane Smith" }
]

2. Get User by ID

Method: GET

Endpoint: /users/:id

Response Example:

{
    "id": 1,
    "name": "John Doe",
    "books": {
        "past": [
            { "name": "1984", "userScore": 9 }
        ],
        "present": [
            { "name": "Brave New World" }
        ]
    }
}

3. Create User

Method: POST

Endpoint: /users

Request Body:

{
    "name": "Alice"
}

Response Example:

{
    "id": 3,
    "name": "Alice"
}

📌 Books

1. Get All Books

Method: GET

Endpoint: /books

Response Example:

[
    { "id": 1, "name": "1984" },
    { "id": 2, "name": "Brave New World" }
]

2. Get Book by ID

Method: GET

Endpoint: /books/:id

Response Example (Scored Book):

{
    "id": 1,
    "name": "1984",
    "score": "8.5"
}

Response Example (Unscored Book):

{
    "id": 2,
    "name": "Dune",
    "score": -1
}

3. Create Book

Method: POST

Endpoint: /books

Request Body:

{
    "name": "Neuromancer"
}

Response Example:

{
    "id": 3,
    "name": "Neuromancer"
}

📌 Borrow/Return Books

1. Borrow a Book

Method: POST

Endpoint: /users/:userId/borrow/:bookId

Response Example:

{
    "message": "Book borrowed successfully"
}

Error Responses:

{
    "error": "This book is currently borrowed by another user"
}

2. Return a Book

Method: POST

Endpoint: /users/:userId/return/:bookId

Request Body:

{
    "userScore": 9
}

Response:

{
    "message": "Book returned successfully",
    "score": 9
}

🧪 5. Testing the API

Use Postman or similar tools for testing the endpoints.

Verify database entries using a SQL client.

📬 6. Support

If you encounter any issues or have questions, feel free to open an issue on the repository.

Happy Coding! 🚀📚
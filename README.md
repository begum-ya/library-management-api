# 📚 Library Management REST API

A RESTful Library Management Application developed with **Node.js**, **Express**, **TypeScript**, **Sequelize**, and **MySQL**.  
The system manages users, books, and borrowing/returning workflows with proper validation, error handling, and relational integrity.

---

## 🚀 Features

### User Management
- List users
- Get user details:
  - User name
  - Previously borrowed books with user ratings
  - Currently borrowed books
- Create a new user

### Book Management
- List books
- Get book details (name, average rating, rating count)
- Create a new book

> 📌 **Note:** Book viewing is optimized for high frequency by storing `avgRating` and `ratingCount` directly in the `books` table.

### Borrowing System
- Borrow a book
- Return a book and give a rating (1–5)
- Enforces **only one active borrower per book**
- Prevents invalid operations (e.g., borrowing an already borrowed book)

---

## 🛠️ Tech Stack

- **Node.js**
- **Express.js**
- **TypeScript**
- **MySQL**
- **Sequelize ORM**
- **Joi** (request validation)
- **Lodash** (data shaping)
- **Helmet & Morgan** (security & logging)

---

## 📁 Project Structure

```
src/
├── app.ts
├── server.ts
├── config/
│   ├── db.ts
│   └── env.ts    
│   └── config.js
├── models/
│   ├── index.ts
│   ├── User.ts
│   ├── Book.ts
│   └── BorrowRecord.ts
├── controllers/
│   ├── UserController.ts
│   ├── BookController.ts
│   └── BorrowRecordController.ts
├── routes/
│   ├── users.ts
│   ├── books.ts
│   └── borrows.ts
├── middleware/
│   ├── errorHandler.ts
│   └── notFound.ts
│   └── validation.ts
├── errors/
│   └── ApiError.ts
├── utils/
│   └── asyncHandler.ts
├── validators/
│   ├── users.validation.ts
│   ├── books.validation.ts
│   └── borrow.validation.ts
└── ddl.sql
```

---

## ⚙️ Environment Variables

Create a `.env` file in the project root:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=library_db
PORT=3000
NODE_ENV=development
```

---

## 🗄️ Database Schema (MySQL)

The project uses **MySQL 8+** with full relational constraints.

### Key Design Decisions
- Borrowing records track `returned` boolean flag
- Only one active borrow per book is enforced at **DB level**
- Average book ratings are stored incrementally for fast reads



## ▶️ Configure Database

Create a MySQL database.

###  Run Migrations

npm run migrate

### To create the schema manually

The full DDL is provided in:

```
ddl.sql
```

To create the schema manually:

```bash
mysql -u root -p library_db < ddl.sql
```

---

## ▶️ Running the Application

### Install dependencies
```bash
npm install
```

### Run in development mode
```bash
npm run dev
```

### Build & run
```bash
npm run build
npm start
```

Server will start at:
```
http://localhost:3000
```

---

## 🔗 API Endpoints

### Users
| Method | Endpoint | Description |
|------|---------|------------|
| GET | `/users` | List users |
| GET | `/users/:id` | Get user details |
| POST | `/users` | Create user |

### Books
| Method | Endpoint | Description |
|------|---------|------------|
| GET | `/books` | List books |
| GET | `/books/:id` | Get book details |
| POST | `/books` | Create book |

### Borrowing
| Method | Endpoint | Description |
|------|---------|------------|
| POST | `/users/:userId/borrow/:bookId` | Borrow a book |
| POST | `/users/:userId/return/:bookId` | Return a book with rating |

---

## ❗ Error Handling

All errors follow a consistent structure:

```json
{
  "error": {
    "code": "BOOK_ALREADY_BORROWED",
    "message": "Book is already borrowed",
    "details": {
      "bookId": 3
    }
  }
}
```

---

## 👤 Author

Begüm Yazıcı

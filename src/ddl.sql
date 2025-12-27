
SET NAMES utf8mb4;
SET time_zone = "+00:00";

DROP TABLE IF EXISTS borrowrecords;
DROP TABLE IF EXISTS books;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL
) ENGINE=InnoDB;

CREATE TABLE books (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  avg_rating decimal(3,2) DEFAULT '0.00',
  rating_count int DEFAULT '0',
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL
) ENGINE=InnoDB;

CREATE TABLE borrowrecords (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  book_id INT UNSIGNED NOT NULL,
  borrowed_at DATETIME NOT NULL,
  returned_at DATETIME,
  returned BOOLEAN DEFAULT FALSE,
  score INT,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL,

  CONSTRAINT fk_borrowrecords_user
    FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE,

  CONSTRAINT fk_borrowrecords_book
    FOREIGN KEY (book_id) REFERENCES books(id)
    ON DELETE CASCADE
);

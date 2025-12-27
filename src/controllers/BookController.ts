import { Request, Response } from 'express';
import { Book } from '../models/Book';
import { BorrowRecord } from '../models';
import _ from 'lodash';
import { ApiError } from '../errors/ApiError';
import { createBookSchema } from '../validators/books.validation';

export const getBooks = async (req: Request, res: Response): Promise<void> => {
    const books = await Book.findAll({
        attributes: ["id", "name"],
        order: [["id", "ASC"]]
    });

    if (!books) {
        throw ApiError.notFound("BOOK_NOT_FOUND", "book not found");
    }

    res.status(200).json(books);
};

export const getBook = async (req: Request, res: Response): Promise<void> => {
    const bookId = Number(req.params.id);
    if (!Number.isInteger(bookId) || bookId <= 0) {
        throw ApiError.badRequest("Book ID must be a positive integer", { id: req.params.id });
    }

   const book = await Book.findByPk(bookId, {
    attributes: ["id", "name", "avgRating", "ratingCount"]
    });

    if (!book) {
        throw ApiError.notFound("BOOK_NOT_FOUND", "Book not found", { id: bookId });
    }

     res.status(200).json({
        id: book.id,
        name: book.name,
        score: (Number(book.ratingCount) === 0)?-1:String(book.avgRating)
    });
};

export const createBook = async (req: Request, res: Response): Promise<void> => {
   const { error, value } = createBookSchema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true
  });

  if (error) {
    throw ApiError.badRequest("Request body validation failed", {
      issues: error.details.map((d) => ({ message: d.message, path: d.path }))
    });
  }

  const name = String(value.name).trim();

  const existing = await Book.findOne({ where: { name } });
  if (existing) {
    throw ApiError.conflict("VALIDATION_ERROR", "Book is already added", { name });
  }

  const book = await Book.create({ name });
  res.status(201).json(book);
};

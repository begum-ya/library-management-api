import { Request, Response } from 'express';
import { BorrowRecord } from '../models/BorrowRecord';
import { Book, User } from '../models';
import _ from 'lodash';
import { ApiError } from '../errors/ApiError';

export const borrowBook = async (req: Request, res: Response): Promise<void> => {
   const userId = Number(req.params.userId);
   const bookId = Number(req.params.bookId);

  if (!Number.isInteger(userId) || userId <= 0 || !Number.isInteger(bookId) || bookId <= 0) {
    throw ApiError.badRequest("userId and bookId must be positive integers", {
      userId: req.params.userId,
      bookId: req.params.bookId
    });
  }
        // Check if the user and book exists
        const [user, book] = await Promise.all([
            User.findByPk(userId),
            Book.findByPk(bookId)
        ]);
    
        

    if (!user) throw ApiError.notFound("USER_NOT_FOUND", "User not found", { userId });
    if (!book) throw ApiError.notFound("BOOK_NOT_FOUND", "Book not found", { bookId });

        // Check if the book is already borrowed
        const existingRecord = await BorrowRecord.findOne({
            where: { bookId, returnedAt: null }
        });
    
        if (existingRecord) {
        throw ApiError.conflict("BOOK_ALREADY_BORROWED", "Book is already borrowed", { bookId });
        }

        await BorrowRecord.create({
            userId,
            bookId,
            borrowedAt: new Date(),
            returnedAt: null,
            score: null,
        });
        res.status(204).send();
 
};

export const returnBook = async (req: Request, res: Response): Promise<void> => {
    const userId = Number(req.params.userId);
    const bookId = Number(req.params.bookId);
    const score = Number(req.body?.score);

    if (!Number.isInteger(userId) || userId <= 0 || !Number.isInteger(bookId) || bookId <= 0) {
        throw ApiError.badRequest("userId and bookId must be positive integers", {
        userId: req.params.userId,
        bookId: req.params.bookId
        });
    }

    if (!Number.isInteger(score) || score < 1 || score > 10) {
        throw ApiError.badRequest("score must be an integer between 1 and 10", { score: req.body?.score });
    }

    // Check if user and book exists
    const [user, book] = await Promise.all([
        User.findByPk(userId),
        Book.findByPk(bookId)
    ]);

    if (!user) throw ApiError.notFound("USER_NOT_FOUND", "User not found", { userId });
    if (!book) throw ApiError.notFound("BOOK_NOT_FOUND", "Book not found", { bookId });


    // Check if the book is borrowed
    const borrowRecord = await BorrowRecord.findOne({
        where: { userId, bookId, returnedAt: null }
    });

     if (!borrowRecord) {
      throw ApiError.notFound("BORROWING_NOT_FOUND", "No active borrow record found for this user and book", {
        userId,
        bookId
      });
    }
    
    borrowRecord.returnedAt = new Date();
    borrowRecord.returned = true;
    borrowRecord.score = score;
    await borrowRecord.save();

     if ((book as any).avgRating !== undefined && (book as any).ratingCount !== undefined) {
      const oldCount = Number((book as any).ratingCount ?? 0);
      const oldAvg = Number((book as any).avgRating ?? 0);

      const newCount = oldCount + 1;
      const newAvg = (oldAvg * oldCount + score) / newCount;

      (book as any).ratingCount = newCount;
      (book as any).avgRating = newAvg;
      await book.save();
     }
    res.status(204).send();
};

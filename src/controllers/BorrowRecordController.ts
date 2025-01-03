import { Request, Response } from 'express';
import { BorrowRecord } from '../models/BorrowRecord';
import { Book, User } from '../models';
import _ from 'lodash';

export const borrowBook = async (req: Request, res: Response): Promise<void> => {
    const userId = Number(req.params.userId);
    const bookId = Number(req.params.bookId);

      // Check if the user or book not null
        if (_.some([userId, bookId], _.isNaN)) {
            res.status(400).json({ error: 'Invalid userId or bookId.' });
            return;
        }

        // Check if the user and book exists
        const [user, book] = await Promise.all([
            User.findByPk(userId),
            Book.findByPk(bookId)
        ]);
    
        if (_.isNil(user)) {
            res.status(404).json({ error: 'User not found.' });
            return;
        }
    
        if (_.isNil(book)) {
            res.status(404).json({ error: 'Book not found.' });
            return;
        }

        // Check if the book is already borrowed
        const existingRecord = await BorrowRecord.findOne({
            where: { bookId, returnedAt: null }
        });
    
        if (!_.isNil(existingRecord)) {
            res.status(409).json({ error: 'Book is already borrowed.' });
            return;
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
    const score = Number(req.body.score);

    if (_.some([userId, bookId], _.isNaN)) {
        res.status(400).json({ error: 'Invalid userId or bookId.' });
        return;
    }
    
    if (_.isNaN(score)) {
        res.status(400).json({ error: 'Invalid score. It must be a numeric value.' });
        return;
    }
    // Check if user and book exists

    const [user, book] = await Promise.all([
        User.findByPk(userId),
        Book.findByPk(bookId)
    ]);

    if (_.isNil(user)) {
        res.status(404).json({ error: 'User not found.' });
        return;
    }

    if (_.isNil(book)) {
        res.status(404).json({ error: 'Book not found.' });
        return;
    }


    // Check if the book is borrowed
    const borrowRecord = await BorrowRecord.findOne({
        where: { userId, bookId, returnedAt: null }
    });

    if (_.isNil(borrowRecord)) {
        res.status(404).json({ error: 'No active borrow record found for this user and book.' });
        return;
    }
    
    borrowRecord.returnedAt = new Date();
    borrowRecord.returned = true;
    borrowRecord.score = score;
    await borrowRecord.save();

    res.status(204).send();
};

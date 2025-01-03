import { Request, Response } from 'express';
import { Book } from '../models/Book';
import { BorrowRecord } from '../models';
import _ from 'lodash';

export const getBooks = async (req: Request, res: Response): Promise<void> => {
    const books = await Book.findAll();

    if (_.isEmpty(books)) {
        res.status(404).json({ error: 'No books found.' });
        return;
    }

    res.status(200).json(books);
};

export const getBook = async (req: Request, res: Response): Promise<void> => {
    const bookId = parseInt(req.params.id);

    if (_.isNaN(bookId)) {
        res.status(400).json({ error: 'Invalid book ID. It must be a number.' });
        return;
    }

    const book = await Book.findByPk(bookId);

    if (_.isEmpty(book)) {
        res.status(404).json({ error: `Book with ID ${bookId} not found.` });
        return;
    }
    
    const borrows = await BorrowRecord.findAll({ where: { bookId: bookId, returned:true } });

    const score =
        borrows.length > 0
            ? borrows.reduce((sum, b) => sum + (b.score || 0), 0) / borrows.length
            : -1;

    res.status(200).json({ id: book.id, name: book.name, score });
};

export const createBook = async (req: Request, res: Response): Promise<void> => {
    const { name } = req.body;

    if (_.isEmpty(name)) {
         res.status(400).json({ error: 'Book name is required.' });
         return;
    }

    const existingBook= await Book.findOne({
        where: { name }
    });

    if (!_.isNil(existingBook)) {
        res.status(409).json({ error: 'Book is already added.' });
        return;
    }
    const book = await Book.create({ name: name });
    res.status(201).json(book);
};

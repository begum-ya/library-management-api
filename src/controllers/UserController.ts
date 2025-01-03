import { NextFunction, Request, Response } from 'express';
import { User } from '../models/User';
import { BorrowRecord } from '../models/BorrowRecord';
import _ from 'lodash';
import { Book } from '../models';

export const getUsers = async (req: Request, res: Response) => {
    const users = await User.findAll();

    if (_.isEmpty(users)) {
        res.status(404).json({ error: 'No users found.' });
        return;
    }
     res.status(200).json(users);
};

export const getUser = async (req: Request, res: Response): Promise<void> => {
    const userId = parseInt(req.params.id);
     
    if (_.isNaN(userId)) {
        res.status(400).json({ error: 'User ID must be a valid number.' });
        return;
    }

        
    const user = await User.findByPk(userId, {
        include: [
            {
                model: BorrowRecord,
                as: 'borrowRecords',
                include: [
                    {
                        model: Book,
                        as: 'book',
                        attributes: ['name']
                    }
                ]
            }
        ]
    });

         if (_.isEmpty(user)) {
            res.status(404).json({ error: `User with ID ${userId} not found.` });
            return;
        }

        const groupedBooks = _.groupBy(user?.borrowRecords, (record: BorrowRecord) => {
            return record.returnedAt ? 'past' : 'present';
        });
    
        const pastBooks = groupedBooks['past']?.map(record => ({
            name: record.book?.name,
            userScore: record.score
        })) || [];
    
        const presentBooks = groupedBooks['present']?.map(record => ({
            name: record.book?.name
        })) || [];

        res.status(200).json({ id: user?.id, name: user?.name, books: { pastBooks, presentBooks } });
};

export const createUser = async (req: Request, res: Response): Promise<void> => {
    const { name } = req.body;
    if (_.isEmpty(_.trim(name))) {
        res.status(400).json({ error: 'Name is required.' });
        return;
    }
    const user = await User.create({ name: name });
   
    res.status(201).json(user);
};

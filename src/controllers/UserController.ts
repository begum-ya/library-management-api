import { NextFunction, Request, Response } from 'express';
import { User } from '../models/User';
import { BorrowRecord } from '../models/BorrowRecord';
import _ from 'lodash';
import { Book } from '../models';
import { createUserSchema } from "../validators/users.validation";
import { ApiError } from '../errors/ApiError';

export const getUsers = async (req: Request, res: Response) => {
    const users = await User.findAll();

   if (!users) {
            throw ApiError.notFound("USER_NOT_FOUND", "User not found");
    }
     res.status(200).json(users);
};

export const getUser = async (req: Request, res: Response): Promise<void> => {
 const userId = Number(req.params.id);
  if (!Number.isInteger(userId) || userId <= 0) {
    throw ApiError.badRequest("User ID must be a positive integer", { id: req.params.id });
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

         if (!user) {
            throw ApiError.notFound("USER_NOT_FOUND", "User not found", { id: userId });
        }

        const groupedBooks = _.groupBy(user?.borrowRecords, (record: BorrowRecord) => {
            return record.returnedAt ? 'past' : 'present';
        });
    
        const past = groupedBooks['past']?.map(record => ({
            name: record.book?.name,
            userScore: record.score
        })) || [];
    
        const present = groupedBooks['present']?.map(record => ({
            name: record.book?.name
        })) || [];

        res.status(200).json({ id: user?.id, name: user?.name, books: { past, present } });
};

export const createUser = async (req: Request, res: Response): Promise<void> => {
   const name = String(req.body.name ?? "").trim();
    if (!name) {
        throw ApiError.badRequest("Name is required");
    }
    const user = await User.create({ name: name });
   
    res.status(201).json(user);
};

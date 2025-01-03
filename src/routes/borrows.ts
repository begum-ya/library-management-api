import express from 'express';
import { borrowBook, returnBook } from '../controllers/BorrowRecordController';
import { check } from 'express-validator';
import { validateRequest } from '../middleware/validation';
import { asyncHandler } from '../utils/asyncHandler';

const router = express.Router();
router.post('/users/:userId/borrow/:bookId', asyncHandler(borrowBook));
router.post('/users/:userId/return/:bookId', [check('score').isInt({ min: 1, max: 10 }), validateRequest], asyncHandler(returnBook));

export default router;
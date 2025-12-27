import express from 'express';
import { borrowBook, returnBook } from '../controllers/BorrowRecordController';
import { validateBody } from '../middleware/validation';
import { asyncHandler } from '../utils/asyncHandler';
import { returnSchema } from '../validators/borrowings.validation';

const router = express.Router();
router.post('/users/:userId/borrow/:bookId',asyncHandler(borrowBook));
router.post('/users/:userId/return/:bookId', validateBody(returnSchema) ,asyncHandler(returnBook));

export default router;
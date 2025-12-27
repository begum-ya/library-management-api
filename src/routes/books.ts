import express from 'express';
import { getBooks, getBook, createBook } from '../controllers/BookController';
import { validateBody } from '../middleware/validation';
import { asyncHandler } from '../utils/asyncHandler';
import { createBookSchema } from '../validators/books.validation';

const router = express.Router();
router.get('/', asyncHandler(getBooks));
router.get('/:id', asyncHandler(getBook));
router.post('/', validateBody(createBookSchema), asyncHandler(createBook));
export default router;
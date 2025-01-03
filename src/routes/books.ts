import express from 'express';
import { getBooks, getBook, createBook } from '../controllers/BookController';
import { check } from 'express-validator';
import { validateRequest } from '../middleware/validation';
import { asyncHandler } from '../utils/asyncHandler';

const router = express.Router();
router.get('/', asyncHandler(getBooks));
router.get('/:id', asyncHandler(getBook));
router.post('/', [check('name').isString(), validateRequest], asyncHandler(createBook));
export default router;
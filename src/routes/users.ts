import express from 'express';
import { getUsers, getUser, createUser } from '../controllers/UserController';
import { check } from 'express-validator';
import { validateRequest } from '../middleware/validation';
import { asyncHandler } from '../utils/asyncHandler';

const router = express.Router();

router.get('/', asyncHandler(getUsers));
router.get('/:id', asyncHandler(getUser));
router.post(
    '/',
    [
        check('name').isString().withMessage('Name must be a string'),
        validateRequest
    ],
    asyncHandler(createUser)
);

export default router;

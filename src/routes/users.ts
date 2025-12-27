import express from 'express';
import { getUsers, getUser, createUser } from '../controllers/UserController';
import { validateBody  } from '../middleware/validation';
import { asyncHandler } from '../utils/asyncHandler';
import { createUserSchema } from '../validators/users.validation';

const router = express.Router();

router.get("/", asyncHandler(getUsers));
router.get("/:id", asyncHandler(getUser));
router.post("/", validateBody(createUserSchema), asyncHandler(createUser));

export default router;

import express from 'express';
import { getUsers, loginUser, registerUser } from '../controllers/user.controller.js';

const router = express.Router();

router.post('/register', registerUser);
router.get('/getAllUser', getUsers)
router.get('/login',loginUser)

export default router;
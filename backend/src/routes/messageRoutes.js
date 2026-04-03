import express, { Router } from 'express'
import { protectRoute } from '../middleware/authMiddleware.js';
import { getMessages, getUserForSideBar, sendMessages } from '../controllers/messageController.js';

const router = express.Router();

router.get('/users',protectRoute,getUserForSideBar);
router.get('/:id',protectRoute,getMessages);
router.post("/send/:id", protectRoute, sendMessages);


export default router
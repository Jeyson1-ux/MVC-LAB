import express from 'express';
import { userRegistration, loginUser} from "../controllers/authController.js";
import { verifyToken } from '../middleware/verifyToken.js';

const router = express.Router();

router.get('/protected', verifyToken, (req, res) => {
    res.json({ 
        message: "You accessed protected route ",
        user: req.user
    });
});

router.post("/register", userRegistration);
router.post("/login", loginUser);

export default router;
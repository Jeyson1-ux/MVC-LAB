import express from 'express';
import { verifyToken } from '../middleware/verifyToken.js';

import {
    createUser,
    getUsers
} from '../controllers/userController.js';

// router kopplar url endpoints till controller funktionerna
//och exekvera de uppgifter som ska göra

const router = express.Router();

//Skapa en ny user
router.post('/', createUser);

//Hämta users

router.get('/', getUsers);

router.get("/protected", verifyToken, (req, res) => {
    res.json({

        message: "You accessed protected route",
        user: req.user
    });
});

export default router;
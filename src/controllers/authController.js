import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

export const userRegistration = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        //1. kolla om användaren redan finns
        const userExists = await User.findOne({ email });

        if (userExists) {
            return res.status(400).json({
                message: "User already exits",
            });
        }
    
    //2. hasha lösenordet
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        //3.skapa användaren i databasen
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        });

        res.status(201).json({
            message: "User created",
            userId: user._id,
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const loginUser = async (req, res) => {
    try{
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "Invalid email or password",
            });
        }

        //Jämföra om mlösenorden matchar
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch){
            return res.status(400).json ({
                message: "Invalid email or password",
            });
        }

        const token = jwt.sign(
            {id: user._id }, //payload - datan som sparas i token
            "secretkey1", // hemlig nyckel som signerar token
            { expiresIn: "1h"} // hur länge token varar
        );

        res.json({
            message: "Login went successfully",
            token,
        });
    } catch (error) {
        res.status(400).json({ message: error.message});
    }

};

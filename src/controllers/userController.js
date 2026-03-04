import User from '../models/userModel.js';

//Controller är logiken bakom API:et
//Skapa användare som vi skickar som request i body
export const createUser = async (req, res) => {
    try{
        const user = await User.create(req.body);

        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

//Hämta alla användare från databasen

export const getUsers = async (req, res) => {
    try {
        const users = await User.find()
        res.json(users);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


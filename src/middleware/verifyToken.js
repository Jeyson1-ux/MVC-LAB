import jwt from 'jsonwebtoken';

export const verifyToken = (req, res, next) => {
    //Hämta authorization header
    const authHeader = req.headers("Authorization");

    if (!authHeader) {
        return res.status(401).json({ message: "No token provided!"});
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({ message: "Invalid token format" });
    }

    try {
        // Verifiera token
        const decoded = jwt.verify(token, "secretkey1");

        // Spara user info i request
        req.user = decoded;

        next(); // släpp igenom
    } catch (error) {
        return res.status(403).json({ message: "Invalid or expired token"});
    }
}; 
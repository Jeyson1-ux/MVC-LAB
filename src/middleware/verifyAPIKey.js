export const verifyAPIKey = (req, res, next) => {
    // En hemlig sträng som klieneten måste skicka med
    //Kan skickas via query

    const apiKeyFromQuery = req.query.apiKey;

    //Eller header
    const apiKeyFromHeader = req.headers['x-api-key'];

    const VALID_API_KEY = "supermilankey";

    if (apiKeyFromQuery === VALID_API_KEY || apiKeyFromHeader === VALID_API_KEY) {
        next(); //Godkänd
    } else {
        res.status(403).json({ message: "Invalid API key" });
    }
};
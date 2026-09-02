const jwt = require('jsonwebtoken');

const verifyToken = (request, response, next) => {
    const authHeader = request.headers['authorization'] || request.headers['Authorization'];
    if (!authHeader) {
        return response.status(401).json({ message: "Access denied. Token missing" });
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
        return response.status(401).json({ message: "Access denied. Token missing" });
    }

    try {
        const secret = "mysecretkey123";
        const decoded = jwt.verify(token, secret);
        request.user = decoded;
        next();
    } catch (error) {
        return response.status(401).json({ message: "Invalid or expired token" });
    }
};

module.exports = verifyToken;

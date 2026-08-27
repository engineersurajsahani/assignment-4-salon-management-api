const jwt = require('jsonwebtoken');

// Protects routes: expects "Authorization: Bearer <token>" header
const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  // Header format must be: Bearer <token>
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Access denied. No token provided.',
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // attach { id, email } from the JWT to the request
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token',
    });
  }
};

module.exports = { verifyToken };

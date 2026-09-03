const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const sanitizeString = (value) => {
  if (typeof value !== "string") {
    return value;
  }

  return value.trim();
};


const validateRegister = (req, res, next) => {
  let { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({
      success: false,
      message: "Username, email and password are required"
    });
  }

  username = sanitizeString(username);
  email = sanitizeString(email).toLowerCase();

  if (!validateEmail(email)) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid email"
    });
  }

  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: "Password must be at least 6 characters"
    });
  }

  req.body.username = username;
  req.body.email = email;

  next();
};


const validateLogin = (req, res, next) => {
  let { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required"
    });
  }

  email = sanitizeString(email).toLowerCase();

  if (!validateEmail(email)) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid email"
    });
  }

  req.body.email = email;

  next();
};

module.exports = {
  validateRegister,
  validateLogin
};
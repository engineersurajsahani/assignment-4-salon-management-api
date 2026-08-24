const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/response');
const { requireString, requireEmail, isBlank } = require('../utils/validate');

// Keeps usernames free of PostgREST/LIKE metacharacters such as % and _.
const USERNAME_REGEX = /^[A-Za-z0-9._-]+$/;

const signToken = (user) =>
  jwt.sign(
    { userId: user.id, username: user.username, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
  );

// POST /register
const register = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body || {};

  const cleanUsername = requireString(username, 'username', { min: 3, max: 50 });
  if (!USERNAME_REGEX.test(cleanUsername)) {
    throw new ApiError(400, 'username may only contain letters, numbers, dot, underscore and hyphen');
  }

  const cleanEmail = requireEmail(email);

  if (isBlank(password)) throw new ApiError(400, 'password is required');
  if (password.length < 6) throw new ApiError(400, 'Password must be at least 6 characters');

  const existing = await User.findByEmailOrUsername(cleanEmail, cleanUsername);
  if (existing) throw new ApiError(409, 'A user with that email or username already exists');

  const user = await User.create({
    username: cleanUsername,
    email: cleanEmail,
    password
  });

  sendSuccess(res, 201, { user, token: signToken(user) }, 'User registered successfully');
});

// POST /login
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body || {};

  if (isBlank(email) || isBlank(password)) {
    throw new ApiError(400, 'email and password are required');
  }

  const record = await User.findByEmail(email.trim().toLowerCase());

  // Same message for an unknown email and a wrong password: do not leak which accounts exist.
  if (!record || !(await User.comparePassword(password, record.password))) {
    throw new ApiError(401, 'Invalid credentials');
  }

  const user = User.toPublic(record);
  sendSuccess(res, 200, { user, token: signToken(user) }, 'Login successful');
});

// GET /me — handy for confirming a token is still valid.
const me = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.userId);
  if (!user) throw new ApiError(404, 'User not found');
  sendSuccess(res, 200, user, 'Current user fetched successfully');
});

module.exports = { register, login, me };

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { supabaseAdmin } = require('../config/supabase');
const asyncHandler = require('../utils/asyncHandler');

const JWT_SECRET = process.env.JWT_SECRET || 'dev-fallback-secret';
const JWT_EXPIRES_IN = '7d';

/**
 * POST /register
 * Register a new user. Password is hashed with bcrypt before storage.
 */
const register = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;

  // --- validation ---
  if (!username || !email || !password) {
    return res.status(400).json({
      success: false,
      message: 'username, email and password are required',
    });
  }

  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'Password must be at least 6 characters',
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid email format',
    });
  }

  // --- check for existing user ---
  const { data: existing, error: lookupError } = await supabaseAdmin
    .from('users')
    .select('id')
    .or(`email.eq.${email.toLowerCase()},username.eq.${username}`)
    .limit(1);

  if (lookupError) throw lookupError;

  if (existing && existing.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Username or email already exists',
    });
  }

  // --- hash password & insert ---
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const { data: user, error: insertError } = await supabaseAdmin
    .from('users')
    .insert({
      username,
      email: email.toLowerCase(),
      password: hashedPassword,
    })
    .select('id, username, email, created_at')
    .single();

  if (insertError) throw insertError;

  return res.status(201).json({
    success: true,
    message: 'User registered successfully',
    user,
  });
});

/**
 * POST /login
 * Verify credentials and return a signed JWT.
 */
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'email and password are required',
    });
  }

  // --- find user ---
  const { data: user, error: lookupError } = await supabaseAdmin
    .from('users')
    .select('*')
    .eq('email', email.toLowerCase())
    .single();

  if (lookupError || !user) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password',
    });
  }

  // --- verify password ---
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password',
    });
  }

  // --- sign JWT ---
  const token = jwt.sign(
    { id: user.id, email: user.email, username: user.username },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );

  return res.status(200).json({
    success: true,
    message: 'Login successful',
    token,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      created_at: user.created_at,
    },
  });
});

module.exports = { register, login };

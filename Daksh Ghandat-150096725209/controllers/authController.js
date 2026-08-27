const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');
const { validateRegister, validateLogin, sanitizeString } = require('../utils/validation');

// POST /register
const register = async (req, res) => {
  try {
    const { isValid, errors } = validateRegister(req.body || {});
    if (!isValid) {
      return res.status(400).json({ success: false, message: errors[0], errors });
    }

    const username = sanitizeString(req.body.username);
    const email = sanitizeString(req.body.email).toLowerCase();
    const { password } = req.body;

    // Check whether the email is already registered
    const { data: existingUser, error: checkError } =
      await userModel.findUserByEmail(email);

    if (checkError) {
      console.error('Register check error:', checkError.message);
      return res
        .status(500)
        .json({ success: false, message: 'Something went wrong. Please try again later.' });
    }

    if (existingUser) {
      return res
        .status(400)
        .json({ success: false, message: 'Email is already registered' });
    }

    // Hash the plain password before storing it (never store plain text)
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const { data: newUser, error: insertError } = await userModel.createUser({
      username,
      email,
      hashedPassword,
    });

    if (insertError) {
      // 23505 = unique violation, in case two requests race for the same email
      if (insertError.code === '23505') {
        return res
          .status(400)
          .json({ success: false, message: 'Email is already registered' });
      }
      console.error('Register insert error:', insertError.message);
      return res
        .status(500)
        .json({ success: false, message: 'Could not create the account. Please try again later.' });
    }

    // newUser contains only id, username and email (no password/hash)
    return res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: newUser,
    });
  } catch (error) {
    console.error('Register error:', error.message);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// POST /login
const login = async (req, res) => {
  try {
    const { isValid, errors } = validateLogin(req.body || {});
    if (!isValid) {
      return res.status(400).json({ success: false, message: errors[0], errors });
    }

    const email = sanitizeString(req.body.email).toLowerCase();
    const { password } = req.body;

    // Find the user by email
    const { data: user, error: userError } = await userModel.findUserByEmail(email);

    if (userError) {
      console.error('Login fetch error:', userError.message);
      return res
        .status(500)
        .json({ success: false, message: 'Something went wrong. Please try again later.' });
    }

    // Same message for "no such user" and "wrong password" (safer)
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: 'Invalid email or password' });
    }

    // Compare the supplied password with the stored bcrypt hash
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res
        .status(401)
        .json({ success: false, message: 'Invalid email or password' });
    }

    // Create a JWT containing the user id and email
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: { id: user.id, username: user.username, email: user.email },
      },
    });
  } catch (error) {
    console.error('Login error:', error.message);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

module.exports = { register, login };

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const {
    createUser,
    findUserByEmail
} = require('../models/userModel');


const register = async (req, res) => {
    try {
        let { username, email, password } = req.body;

        // Validate required fields
        if (!username || !email || !password) {
            return res.status(400).json({
                message: 'Username, email and password are required'
            });
        }

        // Sanitize input
        username = username.trim();
        email = email.trim().toLowerCase();

        if (!username || !email || !password.trim()) {
            return res.status(400).json({
                message: 'Username, email and password cannot be empty'
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: 'Password must be at least 6 characters'
            });
        }

        // Check whether email already exists
        const existingUser = await findUserByEmail(email);

        if (existingUser) {
            return res.status(400).json({
                message: 'Email already registered'
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Store user
        const user = await createUser({
            username,
            email,
            password: hashedPassword
        });

        return res.status(201).json({
            message: 'User registered successfully',
            user: {
                id: user.id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.error('Register error:', error);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};


const login = async (req, res) => {
    try {
        let { email, password } = req.body;

        // Validate required fields
        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        // Sanitize email
        email = email.trim().toLowerCase();

        // Find user
        const user = await findUserByEmail(email);

        if (!user) {
            return res.status(400).json({
                message: 'Invalid email or password'
            });
        }

        // Compare password
        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(400).json({
                message: 'Invalid email or password'
            });
        }

        // Generate JWT
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: '1h'
            }
        );

        return res.status(200).json({
            message: 'Login successful',
            token
        });

    } catch (error) {
        console.error('Login error:', error);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};


module.exports = {
    register,
    login
};
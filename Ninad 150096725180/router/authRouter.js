const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

router.post(`/register`, async (request, response) => {
    try {
        const { username, email, password } = request.body;
        if (!username) {
            return response.status(400).json({ message: `Username is required` });
        }
        if (!email) {
            return response.status(400).json({ message: `Email is required` });
        }
        if (!password) {
            return response.status(400).json({ message: `Password is required` });
        }

        const existingUser = await User.findByEmail(email);
        if (existingUser) {
            return response.status(400).json({ message: `User already exists` });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({ username, email, password: hashedPassword });
        response.status(201).json({ message: "User registered successfully", user });

    } catch (error) {
        response.status(500).json({ message: error.message });
    }
});

router.post(`/login`, async (request, response) => {
    try {
        const { email, password } = request.body;
        if (!email) {
            return response.status(400).json({ message: `Email is required` });
        }
        if (!password) {
            return response.status(400).json({ message: `Password is required` });
        }

        const user = await User.findByEmail(email);
        if (!user) {
            return response.status(400).json({ message: `Invalid email or password` });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return response.status(400).json({ message: `Invalid email or password` });
        }

        const secret = "mysecretkey123";
        const token = jwt.sign({ id: user.id, email: user.email }, secret, { expiresIn: '1d' });
        response.status(200).json({ message: "Login successful", token });

    } catch (error) {
        response.status(500).json({ message: error.message });
    }
});

module.exports = router;

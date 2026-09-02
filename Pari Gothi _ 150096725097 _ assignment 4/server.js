const express = require('express');
require('dotenv').config();

const loggerMiddleware = require('./middleware/loggerMiddleware');

const authRoutes = require('./routes/authRoutes');
const salonRoutes = require('./routes/salonRoutes');
const serviceRoutes = require('./routes/serviceRoutes');

const app = express();

app.use(express.json());

// Request logger
app.use(loggerMiddleware);

// Authentication
app.use('/', authRoutes);

// Salons
app.use('/salons', salonRoutes);

// Services
app.use('/services', serviceRoutes);

// Welcome route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to Salon APIs'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found'
    });
});

// General error handler
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);

    res.status(500).json({
        message: 'Internal server error'
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
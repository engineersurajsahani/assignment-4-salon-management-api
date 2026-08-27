require('dotenv').config();
const express = require('express');

const logger = require('./middleware/loggerMiddleware');
const authRoutes = require('./routes/authRoutes');
const salonRoutes = require('./routes/salonRoutes');
const serviceRoutes = require('./routes/serviceRoutes');

const app = express();

// Built-in middleware to parse JSON request bodies
app.use(express.json());

// Custom logger applied globally to every request
app.use(logger);

// Root route
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Welcome to Salon APIs' });
});

// Register route modules (auth routes define their own full paths)
app.use(authRoutes);
app.use('/salons', salonRoutes);
app.use('/services', serviceRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Central error handling middleware (must have 4 parameters)
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON format in request body',
    });
  }
  console.error('Unhandled error:', err.message);
  return res.status(500).json({ success: false, message: 'Internal server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Salon Management API is running on http://localhost:${PORT}`);
});

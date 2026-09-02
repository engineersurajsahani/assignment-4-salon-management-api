require('dotenv').config({ override: true });

const express = require('express');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const authRoutes = require('./routes/authRoutes');
const salonRoutes = require('./routes/salonRoutes');
const serviceRoutes = require('./routes/serviceRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// --- Global middleware ---
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

// --- Routes ---
app.get('/', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Salon APIs',
    endpoints: {
      auth: '/register, /login',
      salons: '/salons',
      topSalons: '/salons/top',
      salonByCity: '/salons/city/:city',
      services: '/services/available',
    },
  });
});

app.use('/', authRoutes);
app.use('/salons', salonRoutes);
app.use('/services', serviceRoutes);

// --- 404 ---
app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// --- Error handler ---
app.use(errorHandler);

// --- Start server ---
// Check if Supabase is configured before starting
const hasSupabase = process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY
  && process.env.SUPABASE_URL !== 'https://your-project-id.supabase.co';

if (!hasSupabase) {
  console.warn('⚠️  Supabase not configured. Set SUPABASE_URL and SUPABASE_ANON_KEY in .env');
  console.warn('   Server will start but database operations will fail until configured.');
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  if (hasSupabase) {
    console.log('✅ Supabase connected');
  }
});

module.exports = app;

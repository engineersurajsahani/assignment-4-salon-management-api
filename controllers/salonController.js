const salonModel = require('../models/salonModel');
const { validateSalon, sanitizeString, isValidUUID } = require('../utils/validation');

// GET /salons  (public)
const getAllSalons = async (req, res) => {
  try {
    const { data, error } = await salonModel.getAllSalons();

    if (error) {
      console.error('Get salons error:', error.message);
      return res.status(500).json({ success: false, message: 'Failed to fetch salons' });
    }

    return res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    console.error('Get salons error:', error.message);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// GET /salons/:id  (public)
const getSalonById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidUUID(id)) {
      return res.status(400).json({ success: false, message: 'Invalid salon id format' });
    }

    const { data, error } = await salonModel.getSalonById(id);

    if (error) {
      console.error('Get salon error:', error.message);
      return res.status(500).json({ success: false, message: 'Failed to fetch salon' });
    }

    if (!data) {
      return res.status(404).json({ success: false, message: 'Salon not found' });
    }

    return res.status(200).json({ success: true, data });
  } catch (error) {
    console.error('Get salon error:', error.message);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// POST /salons  (protected)
const createSalon = async (req, res) => {
  try {
    const { isValid, errors } = validateSalon(req.body || {});
    if (!isValid) {
      return res.status(400).json({ success: false, message: errors[0], errors });
    }

    const name = sanitizeString(req.body.name);
    const city = sanitizeString(req.body.city);
    const address = sanitizeString(req.body.address);
    const { rating } = req.body;

    const salonData = { name, city, address };
    if (rating !== undefined) {
      salonData.rating = rating;
    }

    const { data, error } = await salonModel.createSalon(salonData);

    if (error) {
      console.error('Create salon error:', error.message);
      return res.status(500).json({ success: false, message: 'Failed to create salon' });
    }

    return res.status(201).json({ success: true, message: 'Salon created successfully', data });
  } catch (error) {
    console.error('Create salon error:', error.message);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// PUT /salons/:id  (protected)
const updateSalon = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidUUID(id)) {
      return res.status(400).json({ success: false, message: 'Invalid salon id format' });
    }

    const { isValid, errors } = validateSalon(req.body || {}, true);
    if (!isValid) {
      return res.status(400).json({ success: false, message: errors[0], errors });
    }

    // Only pick the fields that were actually sent
    const updates = {};
    if (req.body.name !== undefined) updates.name = sanitizeString(req.body.name);
    if (req.body.city !== undefined) updates.city = sanitizeString(req.body.city);
    if (req.body.address !== undefined) updates.address = sanitizeString(req.body.address);
    if (req.body.rating !== undefined) updates.rating = req.body.rating;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Provide at least one field to update (name, city, address, rating)',
      });
    }

    const { data: existingSalon, error: fetchError } = await salonModel.getSalonById(id);

    if (fetchError) {
      console.error('Update salon fetch error:', fetchError.message);
      return res.status(500).json({ success: false, message: 'Failed to update salon' });
    }

    if (!existingSalon) {
      return res.status(404).json({ success: false, message: 'Salon not found' });
    }

    const { data, error } = await salonModel.updateSalon(id, updates);

    if (error) {
      console.error('Update salon error:', error.message);
      return res.status(500).json({ success: false, message: 'Failed to update salon' });
    }

    return res.status(200).json({ success: true, message: 'Salon updated successfully', data });
  } catch (error) {
    console.error('Update salon error:', error.message);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// DELETE /salons/:id  (protected)
const deleteSalon = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidUUID(id)) {
      return res.status(400).json({ success: false, message: 'Invalid salon id format' });
    }

    const { data: existingSalon, error: fetchError } = await salonModel.getSalonById(id);

    if (fetchError) {
      console.error('Delete salon fetch error:', fetchError.message);
      return res.status(500).json({ success: false, message: 'Failed to delete salon' });
    }

    if (!existingSalon) {
      return res.status(404).json({ success: false, message: 'Salon not found' });
    }

    const { error } = await salonModel.deleteSalon(id);

    if (error) {
      console.error('Delete salon error:', error.message);
      return res.status(500).json({ success: false, message: 'Failed to delete salon' });
    }

    return res.status(200).json({ success: true, message: 'Salon deleted successfully' });
  } catch (error) {
    console.error('Delete salon error:', error.message);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// GET /salons/top  (public)
const getTopSalons = async (req, res) => {
  try {
    const { data, error } = await salonModel.getTopSalons();

    if (error) {
      console.error('Get top salons error:', error.message);
      return res.status(500).json({ success: false, message: 'Failed to fetch top salons' });
    }

    return res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    console.error('Get top salons error:', error.message);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// GET /salons/city/:city  (public)
const getSalonsByCity = async (req, res) => {
  try {
    const city = sanitizeString(req.params.city);

    if (!city) {
      return res.status(400).json({ success: false, message: 'City is required' });
    }

    const { data, error } = await salonModel.getSalonsByCity(city);

    if (error) {
      console.error('Get salons by city error:', error.message);
      return res.status(500).json({ success: false, message: 'Failed to fetch salons by city' });
    }

    return res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    console.error('Get salons by city error:', error.message);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

module.exports = {
  getAllSalons,
  getSalonById,
  createSalon,
  updateSalon,
  deleteSalon,
  getTopSalons,
  getSalonsByCity,
};

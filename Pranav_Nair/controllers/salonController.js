const { supabaseAdmin } = require('../config/supabase');
const asyncHandler = require('../utils/asyncHandler');

/**
 * GET /salons
 * Return all salons, optionally filtered by city query param.
 */
const getAllSalons = asyncHandler(async (req, res) => {
  let query = supabaseAdmin.from('salons').select('*');

  if (req.query.city) {
    query = query.ilike('city', req.query.city);
  }

  const { data: salons, error } = await query.order('rating', { ascending: false });

  if (error) throw error;

  return res.status(200).json({
    success: true,
    count: salons.length,
    salons,
  });
});

/**
 * GET /salons/top
 * Return the top 5 salons by rating.
 */
const getTopSalons = asyncHandler(async (req, res) => {
  const { data: salons, error } = await supabaseAdmin
    .from('salons')
    .select('*')
    .order('rating', { ascending: false })
    .limit(5);

  if (error) throw error;

  return res.status(200).json({
    success: true,
    count: salons.length,
    salons,
  });
});

/**
 * GET /salons/city/:city
 * Return all salons in a specific city.
 */
const getSalonsByCity = asyncHandler(async (req, res) => {
  const { city } = req.params;

  const { data: salons, error } = await supabaseAdmin
    .from('salons')
    .select('*')
    .ilike('city', city)
    .order('rating', { ascending: false });

  if (error) throw error;

  return res.status(200).json({
    success: true,
    count: salons.length,
    salons,
  });
});

/**
 * GET /salons/:id
 * Return a single salon by UUID.
 */
const getSalonById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const { data: salon, error } = await supabaseAdmin
    .from('salons')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !salon) {
    return res.status(404).json({
      success: false,
      message: 'Salon not found',
    });
  }

  return res.status(200).json({
    success: true,
    salon,
  });
});

/**
 * POST /salons
 * Create a new salon (JWT required).
 */
const createSalon = asyncHandler(async (req, res) => {
  const { name, city, address, rating } = req.body;

  if (!name || !city || !address) {
    return res.status(400).json({
      success: false,
      message: 'name, city and address are required',
    });
  }

  if (rating !== undefined && (typeof rating !== 'number' || rating < 0 || rating > 5)) {
    return res.status(400).json({
      success: false,
      message: 'rating must be a number between 0 and 5',
    });
  }

  const { data: salon, error } = await supabaseAdmin
    .from('salons')
    .insert({ name, city, address, rating: rating || 0 })
    .select()
    .single();

  if (error) throw error;

  return res.status(201).json({
    success: true,
    message: 'Salon created successfully',
    salon,
  });
});

/**
 * PUT /salons/:id
 * Update a salon (JWT required).
 */
const updateSalon = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, city, address, rating } = req.body;

  // Check salon exists
  const { data: existing } = await supabaseAdmin
    .from('salons')
    .select('id')
    .eq('id', id)
    .single();

  if (!existing) {
    return res.status(404).json({
      success: false,
      message: 'Salon not found',
    });
  }

  const updates = {};
  if (name !== undefined) updates.name = name;
  if (city !== undefined) updates.city = city;
  if (address !== undefined) updates.address = address;
  if (rating !== undefined) {
    if (typeof rating !== 'number' || rating < 0 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'rating must be a number between 0 and 5',
      });
    }
    updates.rating = rating;
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({
      success: false,
      message: 'No fields to update',
    });
  }

  const { data: salon, error } = await supabaseAdmin
    .from('salons')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;

  return res.status(200).json({
    success: true,
    message: 'Salon updated successfully',
    salon,
  });
});

/**
 * DELETE /salons/:id
 * Delete a salon and its services (JWT required).
 */
const deleteSalon = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const { data: existing } = await supabaseAdmin
    .from('salons')
    .select('id')
    .eq('id', id)
    .single();

  if (!existing) {
    return res.status(404).json({
      success: false,
      message: 'Salon not found',
    });
  }

  // Delete associated services first
  await supabaseAdmin.from('services').delete().eq('salon_id', id);

  const { error } = await supabaseAdmin
    .from('salons')
    .delete()
    .eq('id', id);

  if (error) throw error;

  return res.status(200).json({
    success: true,
    message: 'Salon and its services deleted successfully',
  });
});

module.exports = {
  getAllSalons,
  getTopSalons,
  getSalonsByCity,
  getSalonById,
  createSalon,
  updateSalon,
  deleteSalon,
};

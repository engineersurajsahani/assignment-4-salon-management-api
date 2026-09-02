const { supabaseAdmin } = require('../config/supabase');
const asyncHandler = require('../utils/asyncHandler');

/**
 * GET /salons/:id/services
 * Return all services for a specific salon.
 */
const getServicesBySalon = asyncHandler(async (req, res) => {
  const { id } = req.params;

  // Verify salon exists
  const { data: salon } = await supabaseAdmin
    .from('salons')
    .select('id')
    .eq('id', id)
    .single();

  if (!salon) {
    return res.status(404).json({
      success: false,
      message: 'Salon not found',
    });
  }

  const { data: services, error } = await supabaseAdmin
    .from('services')
    .select('*')
    .eq('salon_id', id)
    .order('service_name');

  if (error) throw error;

  return res.status(200).json({
    success: true,
    count: services.length,
    services,
  });
});

/**
 * GET /services/available
 * Return all available services across all salons.
 */
const getAvailableServices = asyncHandler(async (req, res) => {
  const { data: services, error } = await supabaseAdmin
    .from('services')
    .select('*')
    .eq('is_available', true)
    .order('service_name');

  if (error) throw error;

  return res.status(200).json({
    success: true,
    count: services.length,
    services,
  });
});

/**
 * POST /salons/:id/services
 * Add a new service to a salon (JWT required).
 */
const createService = asyncHandler(async (req, res) => {
  const { id: salon_id } = req.params;
  const { serviceName, price, duration, isAvailable } = req.body;

  if (!serviceName || price === undefined) {
    return res.status(400).json({
      success: false,
      message: 'serviceName and price are required',
    });
  }

  if (typeof price !== 'number' || price < 0) {
    return res.status(400).json({
      success: false,
      message: 'price must be a non-negative number',
    });
  }

  // Verify salon exists
  const { data: salon } = await supabaseAdmin
    .from('salons')
    .select('id')
    .eq('id', salon_id)
    .single();

  if (!salon) {
    return res.status(404).json({
      success: false,
      message: 'Salon not found',
    });
  }

  const { data: service, error } = await supabaseAdmin
    .from('services')
    .insert({
      salon_id,
      service_name: serviceName,
      price,
      duration: duration || null,
      is_available: isAvailable !== undefined ? isAvailable : true,
    })
    .select()
    .single();

  if (error) throw error;

  return res.status(201).json({
    success: true,
    message: 'Service added successfully',
    service,
  });
});

/**
 * PUT /services/:id
 * Update a service (JWT required).
 */
const updateService = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { serviceName, price, duration, isAvailable } = req.body;

  const { data: existing } = await supabaseAdmin
    .from('services')
    .select('id')
    .eq('id', id)
    .single();

  if (!existing) {
    return res.status(404).json({
      success: false,
      message: 'Service not found',
    });
  }

  const updates = {};
  if (serviceName !== undefined) updates.service_name = serviceName;
  if (price !== undefined) {
    if (typeof price !== 'number' || price < 0) {
      return res.status(400).json({
        success: false,
        message: 'price must be a non-negative number',
      });
    }
    updates.price = price;
  }
  if (duration !== undefined) updates.duration = duration;
  if (isAvailable !== undefined) updates.is_available = isAvailable;

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({
      success: false,
      message: 'No fields to update',
    });
  }

  const { data: service, error } = await supabaseAdmin
    .from('services')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;

  return res.status(200).json({
    success: true,
    message: 'Service updated successfully',
    service,
  });
});

/**
 * DELETE /services/:id
 * Delete a service (JWT required).
 */
const deleteService = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const { data: existing } = await supabaseAdmin
    .from('services')
    .select('id')
    .eq('id', id)
    .single();

  if (!existing) {
    return res.status(404).json({
      success: false,
      message: 'Service not found',
    });
  }

  const { error } = await supabaseAdmin
    .from('services')
    .delete()
    .eq('id', id);

  if (error) throw error;

  return res.status(200).json({
    success: true,
    message: 'Service deleted successfully',
  });
});

module.exports = {
  getServicesBySalon,
  getAvailableServices,
  createService,
  updateService,
  deleteService,
};

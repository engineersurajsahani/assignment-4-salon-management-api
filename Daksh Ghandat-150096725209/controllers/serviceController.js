const serviceModel = require('../models/serviceModel');
const salonModel = require('../models/salonModel');
const { validateService, sanitizeString, isValidUUID } = require('../utils/validation');


const getServicesBySalon = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidUUID(id)) {
      return res.status(400).json({ success: false, message: 'Invalid salon id format' });
    }

    
    const { data: salon, error: salonError } = await salonModel.getSalonById(id);

    if (salonError) {
      console.error('Get services salon fetch error:', salonError.message);
      return res.status(500).json({ success: false, message: 'Failed to fetch services' });
    }

    if (!salon) {
      return res.status(404).json({ success: false, message: 'Salon not found' });
    }

    const { data, error } = await serviceModel.getServicesBySalonId(id);

    if (error) {
      console.error('Get services error:', error.message);
      return res.status(500).json({ success: false, message: 'Failed to fetch services' });
    }

    return res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    console.error('Get services error:', error.message);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// POST /salons/:id/services  (protected)
const createServiceForSalon = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidUUID(id)) {
      return res.status(400).json({ success: false, message: 'Invalid salon id format' });
    }

    // Verify the salon exists before inserting the service
    const { data: salon, error: salonError } = await salonModel.getSalonById(id);

    if (salonError) {
      console.error('Create service salon fetch error:', salonError.message);
      return res.status(500).json({ success: false, message: 'Failed to create service' });
    }

    if (!salon) {
      return res.status(404).json({ success: false, message: 'Salon not found' });
    }

    const { isValid, errors } = validateService(req.body || {});
    if (!isValid) {
      return res.status(400).json({ success: false, message: errors[0], errors });
    }

    const serviceData = {
      salonId: id,
      serviceName: sanitizeString(req.body.serviceName),
      price: req.body.price,
    };
    if (req.body.duration !== undefined) {
      serviceData.duration = sanitizeString(req.body.duration);
    }
    if (req.body.isAvailable !== undefined) {
      serviceData.isAvailable = req.body.isAvailable;
    }

    const { data, error } = await serviceModel.createService(serviceData);

    if (error) {
      console.error('Create service error:', error.message);
      return res.status(500).json({ success: false, message: 'Failed to create service' });
    }

    return res.status(201).json({ success: true, message: 'Service created successfully', data });
  } catch (error) {
    console.error('Create service error:', error.message);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// PUT /services/:id  (protected)
const updateService = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidUUID(id)) {
      return res.status(400).json({ success: false, message: 'Invalid service id format' });
    }

    const { isValid, errors } = validateService(req.body || {}, true);
    if (!isValid) {
      return res.status(400).json({ success: false, message: errors[0], errors });
    }

    const updates = {};
    if (req.body.serviceName !== undefined) updates.serviceName = sanitizeString(req.body.serviceName);
    if (req.body.price !== undefined) updates.price = req.body.price;
    if (req.body.duration !== undefined) updates.duration = sanitizeString(req.body.duration);
    if (req.body.isAvailable !== undefined) updates.isAvailable = req.body.isAvailable;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Provide at least one field to update (serviceName, price, duration, isAvailable)',
      });
    }

    const { data: existingService, error: fetchError } = await serviceModel.getServiceById(id);

    if (fetchError) {
      console.error('Update service fetch error:', fetchError.message);
      return res.status(500).json({ success: false, message: 'Failed to update service' });
    }

    if (!existingService) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    const { data, error } = await serviceModel.updateService(id, updates);

    if (error) {
      console.error('Update service error:', error.message);
      return res.status(500).json({ success: false, message: 'Failed to update service' });
    }

    return res.status(200).json({ success: true, message: 'Service updated successfully', data });
  } catch (error) {
    console.error('Update service error:', error.message);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// DELETE /services/:id  (protected)
const deleteService = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidUUID(id)) {
      return res.status(400).json({ success: false, message: 'Invalid service id format' });
    }

    const { data: existingService, error: fetchError } = await serviceModel.getServiceById(id);

    if (fetchError) {
      console.error('Delete service fetch error:', fetchError.message);
      return res.status(500).json({ success: false, message: 'Failed to delete service' });
    }

    if (!existingService) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    const { error } = await serviceModel.deleteService(id);

    if (error) {
      console.error('Delete service error:', error.message);
      return res.status(500).json({ success: false, message: 'Failed to delete service' });
    }

    return res.status(200).json({ success: true, message: 'Service deleted successfully' });
  } catch (error) {
    console.error('Delete service error:', error.message);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// GET /services/available  (public)
const getAvailableServices = async (req, res) => {
  try {
    const { data, error } = await serviceModel.getAvailableServices();

    if (error) {
      console.error('Get available services error:', error.message);
      return res
        .status(500)
        .json({ success: false, message: 'Failed to fetch available services' });
    }

    return res.status(200).json({ success: true, count: data.length, data });
  } catch (error) {
    console.error('Get available services error:', error.message);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

module.exports = {
  getServicesBySalon,
  createServiceForSalon,
  updateService,
  deleteService,
  getAvailableServices,
};

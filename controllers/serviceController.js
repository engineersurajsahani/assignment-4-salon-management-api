const Service = require('../models/Service');
const Salon = require('../models/Salon');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/response');
const {
  requireString,
  requireUuid,
  requireNumber,
  optionalNumber,
  optionalBoolean
} = require('../utils/validate');

// Accepts "40 min", "1 hr", "1 hour 30 min" — anything that leads with a number.
const requireDuration = (value) => {
  const duration = requireString(value, 'duration', { max: 50 });
  if (!/^\d+(\.\d+)?\s*\w/.test(duration)) {
    throw new ApiError(400, 'duration must start with a number, e.g. "40 min"');
  }
  return duration;
};

// GET /salons/:id/services — supports ?isAvailable=true|false
const getServicesBySalon = asyncHandler(async (req, res) => {
  const salonId = requireUuid(req.params.id, 'salon id');

  const salon = await Salon.findById(salonId);
  if (!salon) throw new ApiError(404, 'Salon not found');

  const services = await Service.findBySalon(salonId, {
    isAvailable: optionalBoolean(req.query.isAvailable, 'isAvailable')
  });

  sendSuccess(
    res,
    200,
    { salon: { id: salon.id, name: salon.name, city: salon.city }, services, count: services.length },
    'Services fetched successfully'
  );
});

// GET /services/available — supports ?city= and ?maxPrice=
const getAvailableServices = asyncHandler(async (req, res) => {
  const services = await Service.findAvailable({
    city: req.query.city ? req.query.city.trim() : undefined,
    maxPrice: optionalNumber(req.query.maxPrice, 'maxPrice', { min: 0 })
  });

  sendSuccess(res, 200, services, 'Available services fetched successfully');
});

// GET /services/:id
const getServiceById = asyncHandler(async (req, res) => {
  const id = requireUuid(req.params.id, 'service id');
  const service = await Service.findById(id);
  if (!service) throw new ApiError(404, 'Service not found');
  sendSuccess(res, 200, service, 'Service fetched successfully');
});

// POST /salons/:id/services (JWT required)
const createService = asyncHandler(async (req, res) => {
  const salonId = requireUuid(req.params.id, 'salon id');
  const { serviceName, price, duration, isAvailable } = req.body || {};

  // Checked up front so a bad salon id reads as 404, not a raw FK violation.
  const salon = await Salon.findById(salonId);
  if (!salon) throw new ApiError(404, 'Salon not found');

  const service = await Service.create({
    salon_id: salonId,
    service_name: requireString(serviceName, 'serviceName', { min: 2, max: 100 }),
    price: requireNumber(price, 'price', { min: 0, max: 1000000 }),
    duration: requireDuration(duration),
    is_available: optionalBoolean(isAvailable, 'isAvailable') ?? true
  });

  sendSuccess(res, 201, service, 'Service created successfully');
});

// PUT /services/:id (JWT required)
const updateService = asyncHandler(async (req, res) => {
  const id = requireUuid(req.params.id, 'service id');
  const { serviceName, price, duration, isAvailable, salonId } = req.body || {};
  const updates = {};

  if (serviceName !== undefined) {
    updates.service_name = requireString(serviceName, 'serviceName', { min: 2, max: 100 });
  }
  if (duration !== undefined) updates.duration = requireDuration(duration);

  const parsedPrice = optionalNumber(price, 'price', { min: 0, max: 1000000 });
  if (parsedPrice !== undefined) updates.price = parsedPrice;

  const parsedAvailable = optionalBoolean(isAvailable, 'isAvailable');
  if (parsedAvailable !== undefined) updates.is_available = parsedAvailable;

  // Moving a service to another salon is allowed, but the target must exist.
  if (salonId !== undefined) {
    const targetId = requireUuid(salonId, 'salonId');
    const salon = await Salon.findById(targetId);
    if (!salon) throw new ApiError(404, 'Target salon not found');
    updates.salon_id = targetId;
  }

  if (Object.keys(updates).length === 0) {
    throw new ApiError(400, 'No valid fields provided to update');
  }

  const service = await Service.update(id, updates);
  if (!service) throw new ApiError(404, 'Service not found');
  sendSuccess(res, 200, service, 'Service updated successfully');
});

// DELETE /services/:id (JWT required)
const deleteService = asyncHandler(async (req, res) => {
  const id = requireUuid(req.params.id, 'service id');
  const service = await Service.remove(id);
  if (!service) throw new ApiError(404, 'Service not found');
  sendSuccess(res, 200, { id: service.id }, 'Service deleted successfully');
});

module.exports = {
  getServicesBySalon,
  getAvailableServices,
  getServiceById,
  createService,
  updateService,
  deleteService
};

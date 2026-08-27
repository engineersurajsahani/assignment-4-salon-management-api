const Salon = require('../models/Salon');
const Service = require('../models/Service');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/response');
const { requireString, requireUuid, optionalNumber } = require('../utils/validate');

// GET /salons — supports ?city=, ?minRating=, ?page=, ?limit=
const getSalons = asyncHandler(async (req, res) => {
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 100);

  const { salons, total } = await Salon.findAll({
    city: req.query.city ? req.query.city.trim() : undefined,
    minRating: optionalNumber(req.query.minRating, 'minRating', { min: 0, max: 5 }),
    limit,
    offset: (page - 1) * limit
  });

  sendSuccess(
    res,
    200,
    { salons, pagination: { page, limit, total, pages: Math.ceil(total / limit) } },
    'Salons fetched successfully'
  );
});

// GET /salons/top — top 5 by rating.
const getTopSalons = asyncHandler(async (req, res) => {
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 5, 1), 50);
  const salons = await Salon.findTop(limit);
  sendSuccess(res, 200, salons, `Top ${salons.length} salons fetched successfully`);
});

// GET /salons/city/:city
const getSalonsByCity = asyncHandler(async (req, res) => {
  const city = requireString(req.params.city, 'city', { max: 100 });
  const salons = await Salon.findByCity(city);
  sendSuccess(res, 200, salons, `Salons in ${city} fetched successfully`);
});

// GET /salons/:id
const getSalonById = asyncHandler(async (req, res) => {
  const id = requireUuid(req.params.id, 'salon id');
  const salon = await Salon.findById(id);
  if (!salon) throw new ApiError(404, 'Salon not found');
  sendSuccess(res, 200, salon, 'Salon fetched successfully');
});

// POST /salons (JWT required)
const createSalon = asyncHandler(async (req, res) => {
  const { name, city, address, rating } = req.body || {};

  const salon = await Salon.create({
    name: requireString(name, 'name', { min: 2, max: 100 }),
    city: requireString(city, 'city', { max: 100 }),
    address: requireString(address, 'address', { min: 5, max: 255 }),
    rating: optionalNumber(rating, 'rating', { min: 0, max: 5 }) ?? 0
  });

  sendSuccess(res, 201, salon, 'Salon created successfully');
});

// PUT /salons/:id (JWT required)
const updateSalon = asyncHandler(async (req, res) => {
  const id = requireUuid(req.params.id, 'salon id');
  const { name, city, address, rating } = req.body || {};
  const updates = {};

  if (name !== undefined) updates.name = requireString(name, 'name', { min: 2, max: 100 });
  if (city !== undefined) updates.city = requireString(city, 'city', { max: 100 });
  if (address !== undefined) updates.address = requireString(address, 'address', { min: 5, max: 255 });

  const parsedRating = optionalNumber(rating, 'rating', { min: 0, max: 5 });
  if (parsedRating !== undefined) updates.rating = parsedRating;

  if (Object.keys(updates).length === 0) {
    throw new ApiError(400, 'No valid fields provided to update');
  }

  const salon = await Salon.update(id, updates);
  if (!salon) throw new ApiError(404, 'Salon not found');
  sendSuccess(res, 200, salon, 'Salon updated successfully');
});

// DELETE /salons/:id (JWT required) — services cascade via the FK in schema.sql.
const deleteSalon = asyncHandler(async (req, res) => {
  const id = requireUuid(req.params.id, 'salon id');

  const serviceCount = await Service.countBySalon(id);
  const salon = await Salon.remove(id);
  if (!salon) throw new ApiError(404, 'Salon not found');

  sendSuccess(
    res,
    200,
    { id: salon.id, deletedServices: serviceCount },
    'Salon deleted successfully'
  );
});

module.exports = {
  getSalons,
  getTopSalons,
  getSalonsByCity,
  getSalonById,
  createSalon,
  updateSalon,
  deleteSalon
};

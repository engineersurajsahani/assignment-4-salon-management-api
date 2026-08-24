const ApiError = require('./ApiError');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const isBlank = (value) => typeof value !== 'string' || value.trim() === '';

// Trims and collapses inner whitespace so " Glow   Salon " stores as "Glow Salon".
const clean = (value) => value.trim().replace(/\s+/g, ' ');

const requireString = (value, field, { min = 1, max = 255 } = {}) => {
  if (isBlank(value)) throw new ApiError(400, `${field} is required`);
  const trimmed = clean(value);
  if (trimmed.length < min) throw new ApiError(400, `${field} must be at least ${min} characters`);
  if (trimmed.length > max) throw new ApiError(400, `${field} must be at most ${max} characters`);
  return trimmed;
};

const requireEmail = (value) => {
  const email = requireString(value, 'email', { max: 255 }).toLowerCase();
  if (!EMAIL_REGEX.test(email)) throw new ApiError(400, 'Invalid email format');
  return email;
};

const requireUuid = (value, field = 'id') => {
  if (isBlank(value) || !UUID_REGEX.test(value.trim())) {
    throw new ApiError(400, `Invalid ${field}: must be a UUID`);
  }
  return value.trim();
};

// Returns undefined when the caller omitted the field, so PATCH-style updates work.
const optionalNumber = (value, field, { min, max } = {}) => {
  if (value === undefined || value === null || value === '') return undefined;
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) throw new ApiError(400, `${field} must be a number`);
  if (min !== undefined && numeric < min) throw new ApiError(400, `${field} cannot be below ${min}`);
  if (max !== undefined && numeric > max) throw new ApiError(400, `${field} cannot be above ${max}`);
  return numeric;
};

const requireNumber = (value, field, options = {}) => {
  const numeric = optionalNumber(value, field, options);
  if (numeric === undefined) throw new ApiError(400, `${field} is required`);
  return numeric;
};

const optionalBoolean = (value, field) => {
  if (value === undefined || value === null || value === '') return undefined;
  if (typeof value === 'boolean') return value;
  if (value === 'true') return true;
  if (value === 'false') return false;
  throw new ApiError(400, `${field} must be a boolean`);
};

module.exports = {
  isBlank,
  clean,
  requireString,
  requireEmail,
  requireUuid,
  requireNumber,
  optionalNumber,
  optionalBoolean,
  UUID_REGEX
};

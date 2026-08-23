const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

// Remove leading/trailing whitespace from string inputs
function sanitizeString(value) {
  if (typeof value !== 'string') {
    return value;
  }
  return value.trim();
}

function isEmpty(value) {
  return value === undefined || value === null || value === '';
}

function isValidEmail(email) {
  return typeof email === 'string' && EMAIL_REGEX.test(email.trim());
}

function isValidUUID(value) {
  return typeof value === 'string' && UUID_REGEX.test(value);
}

function isValidUsername(username) {
  if (typeof username !== 'string') return false;
  const trimmed = username.trim();
  return trimmed.length >= 3 && trimmed.length <= 30;
}

function isValidPassword(password) {
  return typeof password === 'string' && password.length >= 6;
}

// Generic non-empty text check with a maximum length
function isValidText(value, maxLength) {
  return (
    typeof value === 'string' &&
    value.trim().length > 0 &&
    value.trim().length <= maxLength
  );
}

// Rating must be a number between 0 and 5
function isValidRating(rating) {
  return (
    typeof rating === 'number' &&
    Number.isFinite(rating) &&
    rating >= 0 &&
    rating <= 5
  );
}

// Price must be a non-negative number
function isValidPrice(price) {
  return (
    typeof price === 'number' && Number.isFinite(price) && price >= 0
  );
}

function isValidBoolean(value) {
  return typeof value === 'boolean';
}

// POST /register
function validateRegister(body) {
  const errors = [];

  if (isEmpty(body.username)) {
    errors.push('Username is required');
  } else if (!isValidUsername(body.username)) {
    errors.push('Username must be a string between 3 and 30 characters');
  }

  if (isEmpty(body.email)) {
    errors.push('Email is required');
  } else if (!isValidEmail(body.email)) {
    errors.push('Please provide a valid email address');
  }

  if (isEmpty(body.password)) {
    errors.push('Password is required');
  } else if (!isValidPassword(body.password)) {
    errors.push('Password must be at least 6 characters long');
  }

  return { isValid: errors.length === 0, errors };
}

// POST /login
function validateLogin(body) {
  const errors = [];

  if (isEmpty(body.email)) {
    errors.push('Email is required');
  } else if (!isValidEmail(body.email)) {
    errors.push('Please provide a valid email address');
  }

  if (isEmpty(body.password)) {
    errors.push('Password is required');
  }

  return { isValid: errors.length === 0, errors };
}

// Salon create (isPartialUpdate = false) and update (isPartialUpdate = true)
function validateSalon(body, isPartialUpdate = false) {
  const errors = [];

  if (!isPartialUpdate || body.name !== undefined) {
    if (isEmpty(body.name)) {
      errors.push('Salon name is required');
    } else if (!isValidText(body.name, 100)) {
      errors.push('Salon name must be between 1 and 100 characters');
    }
  }

  if (!isPartialUpdate || body.city !== undefined) {
    if (isEmpty(body.city)) {
      errors.push('City is required');
    } else if (!isValidText(body.city, 100)) {
      errors.push('City must be between 1 and 100 characters');
    }
  }

  if (!isPartialUpdate || body.address !== undefined) {
    if (isEmpty(body.address)) {
      errors.push('Address is required');
    } else if (!isValidText(body.address, 200)) {
      errors.push('Address must be between 1 and 200 characters');
    }
  }

  if (body.rating !== undefined && !isValidRating(body.rating)) {
    errors.push('Rating must be a number between 0 and 5');
  }

  return { isValid: errors.length === 0, errors };
}

// Service create (isPartialUpdate = false) and update (isPartialUpdate = true)
function validateService(body, isPartialUpdate = false) {
  const errors = [];

  if (!isPartialUpdate || body.serviceName !== undefined) {
    if (isEmpty(body.serviceName)) {
      errors.push('Service name is required');
    } else if (!isValidText(body.serviceName, 100)) {
      errors.push('Service name must be between 1 and 100 characters');
    }
  }

  if (!isPartialUpdate || body.price !== undefined) {
    if (isEmpty(body.price)) {
      errors.push('Price is required');
    } else if (!isValidPrice(body.price)) {
      errors.push('Price must be a non-negative number');
    }
  }

  if (body.duration !== undefined && !isValidText(body.duration, 50)) {
    errors.push('Duration must be a non-empty string of at most 50 characters');
  }

  if (body.isAvailable !== undefined && !isValidBoolean(body.isAvailable)) {
    errors.push('isAvailable must be true or false');
  }

  return { isValid: errors.length === 0, errors };
}

module.exports = {
  sanitizeString,
  isEmpty,
  isValidEmail,
  isValidUUID,
  isValidUsername,
  isValidPassword,
  isValidText,
  isValidRating,
  isValidPrice,
  isValidBoolean,
  validateRegister,
  validateLogin,
  validateSalon,
  validateService,
};

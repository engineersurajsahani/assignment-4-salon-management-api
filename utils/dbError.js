const ApiError = require('./ApiError');

// Postgres error codes surfaced by PostgREST that map to a client-side mistake.
const CODE_MAP = {
  '23505': [409, 'Record already exists'],
  '23503': [400, 'Referenced record does not exist'],
  '23502': [400, 'A required field is missing'],
  '22P02': [400, 'Invalid value for one of the fields'],
  '23514': [400, 'A field failed a database constraint']
};

// Turns a Supabase { error } object into an ApiError. `context` names the operation.
const toApiError = (error, context = 'Database operation') => {
  const mapped = CODE_MAP[error.code];
  if (mapped) return new ApiError(mapped[0], `${mapped[1]} (${context})`);

  // Table or column missing: a setup problem, not a client problem.
  if (error.code === '42P01' || error.code === 'PGRST205') {
    console.error('[DB] Schema error:', error.message);
    return new ApiError(500, 'Database schema is not initialised. Run schema.sql in Supabase.');
  }

  console.error(`[DB] ${context} failed:`, error.message);
  return new ApiError(500, `${context} failed`);
};

// Every model call funnels through this so a Supabase error never escapes silently.
const unwrap = ({ data, error }, context) => {
  if (error) throw toApiError(error, context);
  return data;
};

module.exports = { toApiError, unwrap };

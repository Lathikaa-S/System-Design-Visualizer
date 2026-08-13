export function errorHandler(error, _request, response, _next) {
  if (error.type === 'entity.parse.failed') {
    return response.status(400).json({ error: 'Invalid JSON request body.' });
  }

  if (error.statusCode) return response.status(error.statusCode).json({ error: error.message });

  console.error('Unexpected server error:', error.message);
  return response.status(500).json({ error: 'Internal server error.' });
}

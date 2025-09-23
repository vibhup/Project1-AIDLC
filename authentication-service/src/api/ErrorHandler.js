class ErrorHandler {
  static handle(error) {
    console.error('Error occurred:', error);

    // Validation errors
    if (error.message.includes('Invalid email format') || 
        error.message.includes('Password must') ||
        error.message.includes('Invalid user ID') ||
        error.message.includes('required')) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          error: 'ValidationError',
          message: error.message,
          timestamp: new Date().toISOString()
        })
      };
    }

    // Authentication errors
    if (error.message.includes('Invalid credentials') ||
        error.message.includes('User already exists') ||
        error.message.includes('Invalid or expired session') ||
        error.message.includes('Invalid refresh token')) {
      return {
        statusCode: 401,
        body: JSON.stringify({
          error: 'AuthenticationError',
          message: 'Authentication failed',
          timestamp: new Date().toISOString()
        })
      };
    }

    // Not found errors
    if (error.message.includes('not found') ||
        error.message.includes('does not exist')) {
      return {
        statusCode: 404,
        body: JSON.stringify({
          error: 'NotFoundError',
          message: 'Resource not found',
          timestamp: new Date().toISOString()
        })
      };
    }

    // AWS service errors
    if (error.code && error.code.startsWith('AWS')) {
      return {
        statusCode: 503,
        body: JSON.stringify({
          error: 'ServiceError',
          message: 'External service unavailable',
          timestamp: new Date().toISOString()
        })
      };
    }

    // Default server error
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: 'InternalServerError',
        message: 'An unexpected error occurred',
        timestamp: new Date().toISOString()
      })
    };
  }

  static addCorsHeaders(response) {
    return {
      ...response,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type,Authorization',
        'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
        ...response.headers
      }
    };
  }
}

module.exports = ErrorHandler;
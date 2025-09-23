class ResponseFormatter {
  static success(data, statusCode = 200) {
    return {
      statusCode,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        success: true,
        data,
        timestamp: new Date().toISOString()
      })
    };
  }

  static created(data) {
    return this.success(data, 201);
  }

  static noContent() {
    return {
      statusCode: 204,
      headers: {
        'Content-Type': 'application/json'
      },
      body: ''
    };
  }

  static error(error, statusCode = 500) {
    return {
      statusCode,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        success: false,
        error: error.message || error,
        timestamp: new Date().toISOString()
      })
    };
  }

  static validationError(message) {
    return this.error({ message }, 400);
  }

  static authenticationError(message = 'Authentication failed') {
    return this.error({ message }, 401);
  }

  static notFound(message = 'Resource not found') {
    return this.error({ message }, 404);
  }

  static serverError(message = 'Internal server error') {
    return this.error({ message }, 500);
  }
}

module.exports = ResponseFormatter;
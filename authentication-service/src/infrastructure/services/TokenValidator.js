const jwt = require('jsonwebtoken');
const AWS = require('aws-sdk');

class TokenValidator {
  constructor(configurationService, logger) {
    this.config = configurationService;
    this.logger = logger;
    this.cognito = new AWS.CognitoIdentityServiceProvider();
    this.userPoolId = this.config.get('USER_POOL_ID');
    this.jwtSecret = this.config.get('JWT_SECRET');
    this.tokenCache = new Map(); // Simple in-memory cache for validation results
    this.cacheTimeout = 300000; // 5 minutes
  }

  async validateAccessToken(accessToken) {
    try {
      this.logger.debug('Validating access token');
      
      // Check cache first
      const cacheKey = this.generateCacheKey(accessToken);
      const cachedResult = this.tokenCache.get(cacheKey);
      
      if (cachedResult && cachedResult.expiresAt > Date.now()) {
        this.logger.debug('Token validation result found in cache');
        return cachedResult.result;
      }

      // Validate with Cognito
      const params = {
        AccessToken: accessToken
      };
      
      const result = await this.cognito.getUser(params).promise();
      
      const validationResult = {
        valid: true,
        userId: result.Username,
        attributes: result.UserAttributes.reduce((acc, attr) => {
          acc[attr.Name] = attr.Value;
          return acc;
        }, {}),
        tokenType: 'access'
      };

      // Cache the result
      this.tokenCache.set(cacheKey, {
        result: validationResult,
        expiresAt: Date.now() + this.cacheTimeout
      });

      this.logger.debug('Access token validated successfully', { userId: result.Username });
      return validationResult;
    } catch (error) {
      this.logger.error('Access token validation failed', { error: error.message });
      
      return {
        valid: false,
        error: error.message,
        tokenType: 'access'
      };
    }
  }

  async validateIdToken(idToken) {
    try {
      this.logger.debug('Validating ID token');
      
      // For production, you would verify the JWT signature with Cognito's public keys
      // For simplicity, we'll decode without verification (not recommended for production)
      const decoded = jwt.decode(idToken, { complete: true });
      
      if (!decoded) {
        throw new Error('Invalid token format');
      }

      const payload = decoded.payload;
      const now = Math.floor(Date.now() / 1000);

      // Check expiration
      if (payload.exp && payload.exp < now) {
        throw new Error('Token expired');
      }

      // Check not before
      if (payload.nbf && payload.nbf > now) {
        throw new Error('Token not yet valid');
      }

      // Check issuer (should match Cognito User Pool)
      const expectedIssuer = `https://cognito-idp.${this.config.get('AWS_REGION')}.amazonaws.com/${this.userPoolId}`;
      if (payload.iss !== expectedIssuer) {
        throw new Error('Invalid token issuer');
      }

      const validationResult = {
        valid: true,
        userId: payload.sub,
        email: payload.email,
        emailVerified: payload.email_verified,
        tokenUse: payload.token_use,
        audience: payload.aud,
        issuer: payload.iss,
        issuedAt: payload.iat,
        expiresAt: payload.exp,
        tokenType: 'id'
      };

      this.logger.debug('ID token validated successfully', { userId: payload.sub });
      return validationResult;
    } catch (error) {
      this.logger.error('ID token validation failed', { error: error.message });
      
      return {
        valid: false,
        error: error.message,
        tokenType: 'id'
      };
    }
  }

  async validateRefreshToken(refreshToken) {
    try {
      this.logger.debug('Validating refresh token');
      
      // Attempt to use refresh token to get new tokens
      const params = {
        AuthFlow: 'REFRESH_TOKEN_AUTH',
        UserPoolId: this.userPoolId,
        ClientId: this.config.get('USER_POOL_CLIENT_ID'),
        AuthParameters: {
          REFRESH_TOKEN: refreshToken
        }
      };
      
      const result = await this.cognito.adminInitiateAuth(params).promise();
      
      const validationResult = {
        valid: true,
        newTokens: {
          accessToken: result.AuthenticationResult.AccessToken,
          idToken: result.AuthenticationResult.IdToken,
          expiresIn: result.AuthenticationResult.ExpiresIn
        },
        tokenType: 'refresh'
      };

      this.logger.debug('Refresh token validated successfully');
      return validationResult;
    } catch (error) {
      this.logger.error('Refresh token validation failed', { error: error.message });
      
      return {
        valid: false,
        error: error.message,
        tokenType: 'refresh'
      };
    }
  }

  async validateCustomToken(token, secret = null) {
    try {
      this.logger.debug('Validating custom token');
      
      const secretToUse = secret || this.jwtSecret;
      const decoded = jwt.verify(token, secretToUse);
      
      const validationResult = {
        valid: true,
        payload: decoded,
        tokenType: 'custom'
      };

      this.logger.debug('Custom token validated successfully', { userId: decoded.userId });
      return validationResult;
    } catch (error) {
      this.logger.error('Custom token validation failed', { error: error.message });
      
      return {
        valid: false,
        error: error.message,
        tokenType: 'custom'
      };
    }
  }

  generateCustomToken(payload, expiresIn = '15m') {
    try {
      const token = jwt.sign(payload, this.jwtSecret, { expiresIn });
      
      this.logger.debug('Custom token generated', { userId: payload.userId });
      return token;
    } catch (error) {
      this.logger.error('Custom token generation failed', { error: error.message });
      throw error;
    }
  }

  extractTokenFromHeader(authorizationHeader) {
    if (!authorizationHeader) {
      return null;
    }

    const parts = authorizationHeader.split(' ');
    
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      return null;
    }

    return parts[1];
  }

  generateCacheKey(token) {
    // Generate a hash of the token for caching (don't store the actual token)
    const crypto = require('crypto');
    return crypto.createHash('sha256').update(token).digest('hex');
  }

  clearCache() {
    this.tokenCache.clear();
    this.logger.debug('Token validation cache cleared');
  }

  cleanupExpiredCache() {
    const now = Date.now();
    let cleanedCount = 0;
    
    for (const [key, value] of this.tokenCache.entries()) {
      if (value.expiresAt <= now) {
        this.tokenCache.delete(key);
        cleanedCount++;
      }
    }
    
    if (cleanedCount > 0) {
      this.logger.debug('Cleaned up expired cache entries', { cleanedCount });
    }
  }

  getCacheStats() {
    const now = Date.now();
    const entries = Array.from(this.tokenCache.values());
    
    return {
      totalEntries: entries.length,
      validEntries: entries.filter(entry => entry.expiresAt > now).length,
      expiredEntries: entries.filter(entry => entry.expiresAt <= now).length
    };
  }

  // Middleware function for Express/Lambda
  createValidationMiddleware() {
    return async (req, res, next) => {
      try {
        const token = this.extractTokenFromHeader(req.headers.authorization);
        
        if (!token) {
          return res.status(401).json({
            error: 'Authorization token required',
            code: 'MISSING_TOKEN'
          });
        }

        const validation = await this.validateAccessToken(token);
        
        if (!validation.valid) {
          return res.status(401).json({
            error: 'Invalid or expired token',
            code: 'INVALID_TOKEN'
          });
        }

        // Add user info to request
        req.user = {
          userId: validation.userId,
          attributes: validation.attributes
        };

        next();
      } catch (error) {
        this.logger.error('Token validation middleware error', { error: error.message });
        return res.status(500).json({
          error: 'Token validation failed',
          code: 'VALIDATION_ERROR'
        });
      }
    };
  }
}

module.exports = TokenValidator;
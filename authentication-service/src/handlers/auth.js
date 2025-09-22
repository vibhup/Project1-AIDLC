const { AuthController } = require('../controllers/AuthController');
const { createContainer } = require('../config/container');

// Initialize container once during cold start
const container = createContainer();
const authController = new AuthController(container);

exports.register = async (event, context) => {
  return await authController.register(event, context);
};

exports.login = async (event, context) => {
  return await authController.login(event, context);
};

exports.logout = async (event, context) => {
  return await authController.logout(event, context);
};

exports.validate = async (event, context) => {
  return await authController.validate(event, context);
};
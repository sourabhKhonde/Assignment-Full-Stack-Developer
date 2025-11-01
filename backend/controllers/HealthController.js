const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/AsyncHandler');
const database = require('../database/Database');

class HealthController {
  checkHealth = asyncHandler(async (req, res) => {
    const healthData = {
      status: 'OK',
      message: 'Server is running',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      database: database.isConnected() ? 'connected' : 'disconnected',
    };

    const response = ApiResponse.success(healthData, 'Health check successful');
    const statusCode = database.isConnected() ? 200 : 503;
    res.status(statusCode).json(response);
  });
}

module.exports = new HealthController();


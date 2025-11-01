const app = require('./app');
const database = require('./database/Database');
const config = require('./config');

class Server {
  constructor() {
    this.app = app;
    this.port = config.port;
  }

  async start() {
    try {
      await database.connect();

      this.app.listen(this.port, () => {
        console.log(`Server is running on port ${this.port}`);
        console.log(`Environment: ${config.nodeEnv}`);
        console.log(`API prefix: ${config.api.prefix}`);
      });
    } catch (error) {
      console.error('Failed to start server:', error);
      process.exit(1);
    }
  }

  async shutdown() {
    try {
      await database.disconnect();
      console.log('Server shutdown complete');
      process.exit(0);
    } catch (error) {
      console.error('Error during shutdown:', error);
      process.exit(1);
    }
  }
}

const server = new Server();
server.start();

process.on('unhandledRejection', (err) => {
  console.error('Unhandled Promise Rejection:', err);
  server.shutdown();
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  server.shutdown();
});

process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  server.shutdown();
});

module.exports = server;

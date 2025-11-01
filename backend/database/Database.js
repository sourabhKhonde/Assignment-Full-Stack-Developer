const mongoose = require('mongoose');
const config = require('../config');
const { DatabaseError } = require('../errors');

class Database {
  constructor() {
    this.connection = null;
  }

  async connect() {
    try {
      const connection = await mongoose.connect(config.database.uri);
      this.connection = connection;
      
      console.log(`MongoDB connected: ${connection.connection.host}`);
      
      mongoose.connection.on('error', (err) => {
        console.error('MongoDB connection error:', err);
      });

      mongoose.connection.on('disconnected', () => {
        console.log('MongoDB disconnected');
      });

      process.on('SIGINT', async () => {
        await this.disconnect();
        process.exit(0);
      });

      return connection;
    } catch (error) {
      console.error('Database connection error:', error.message);
      console.error('Please ensure MongoDB is running and the connection string is correct.');
      console.error(`Connection URI: ${config.database.uri}`);
      throw new DatabaseError(`Failed to connect to database: ${error.message}`);
    }
  }

  async disconnect() {
    try {
      if (this.connection) {
        await mongoose.disconnect();
        console.log('MongoDB disconnected successfully');
      }
    } catch (error) {
      console.error('Error disconnecting from database:', error);
      throw new DatabaseError(`Failed to disconnect from database: ${error.message}`);
    }
  }

  isConnected() {
    return mongoose.connection.readyState === 1;
  }
}

module.exports = new Database();


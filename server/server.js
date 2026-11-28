const app = require('./app');
const connectDB = require('./config/db');
const { seedIfEmpty } = require('./utils/seedData');

// Connect to MongoDB and auto-seed demo data if database is empty
connectDB().then(() => seedIfEmpty());

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`[CivicPulse Server] Running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
  console.error(`[Unhandled Rejection Error]: ${err.message}`);
});

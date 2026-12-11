require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoute');
const { notFoundHandler, errorHandler } = require('./middleware/errorMiddleware');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.get('/health', async (_req, res) => {
  if (mongoose.connection.readyState !== 1 || !mongoose.connection.db) {
    return res.status(503).json({
      status: 'error',
      message: 'Database is unavailable',
    });
  }

  try {
    await mongoose.connection.db.admin().ping();
    return res.status(200).json({
      status: 'OK',
      message: 'Server is running',
    });
  } catch (_err) {
    return res.status(503).json({
      status: 'error',
      message: 'Database is unavailable',
    });
  }
});

app.use('/api/users', userRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

async function startServer() {
  try {
    await connectDB(process.env.MONGO_URI || process.env.MONGODB_URI);
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
}

startServer();

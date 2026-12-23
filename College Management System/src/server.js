import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import { fileURLToPath } from 'node:url';

// Load .env from the project root (one level above /src)
dotenv.config({
  path: fileURLToPath(new URL('../.env', import.meta.url))
});

import authRoutes from '../routes/authRoutes.js';
import studentRoutes from '../routes/studentRoutes.js';
import staffRoutes from '../routes/staffRoutes.js';
import departmentRoutes from '../routes/departmentRoutes.js';
import parentRoutes from '../routes/parentRoutes.js';
import { protect } from '../middleware/auth.js';

const app = express();

app.use(cors());
app.use(express.json({ limit: '8mb' }));

// Home route
app.get('/', (req, res) => {
  res.send('College Management System API Running Successfully');
});

// Public routes
app.use('/api/auth', authRoutes);

// Protected routes (need "Authorization: Bearer <token>")
app.use('/api/students', protect, studentRoutes);
app.use('/api/staff', protect, staffRoutes);
app.use('/api/departments', protect, departmentRoutes);
app.use('/api/parents', protect, parentRoutes);

// 404 + error handlers
app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
});

app.use((err, req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    if (!process.env.MONGO_URI) throw new Error('MONGO_URI is missing in .env file');
    if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is missing in .env file');

    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected Successfully');

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (error) {
    console.error('Server Startup Error:', error.message);
    process.exit(1);
  }
};

startServer();

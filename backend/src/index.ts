import express from 'express';
import dotenv from 'dotenv';
import { logger } from './utils/logger';
import { authRoutes } from './api/auth.routes';
import { claimsRoutes } from './api/claims.routes';
import { settlementsRoutes } from './api/settlements.routes';
import { errorHandler } from './middleware/errorHandler';

dotenv.config();

const app = express();
const PORT = process.env.API_PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/claims', claimsRoutes);
app.use('/api/settlements', settlementsRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  logger.info(`ClaimFlow API running on port ${PORT}`);
});

export default app;

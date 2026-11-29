import express from 'express';
import cors from 'cors';
import path from 'path';
import dotenv from 'dotenv';
import { initializeDatabase } from './database';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Allow Vercel frontend + local dev
const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:5173',
  'https://rg-events-414g.vercel.app',
  process.env.FRONTEND_URL,
].filter(Boolean) as string[];

app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files (only used when NOT using Cloudinary)
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

// Routes
import authRoutes from './routes/auth';
import categoryRoutes from './routes/categories';
import mediaRoutes from './routes/media';
import enquiryRoutes from './routes/enquiries';
import testimonialRoutes from './routes/testimonials';
import settingsRoutes from './routes/settings';
import adminRoutes from './routes/admin';

app.use('/api/auth', authRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/media', mediaRoutes);
app.use('/api/enquiries', enquiryRoutes);
app.use('/api/testimonials', testimonialRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/admin', adminRoutes);

app.get('/api/health', (_req, res) => res.json({ status: 'ok', message: 'RG Events API running' }));

// Initialize DB then start server
initializeDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 RG Events server running on http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error('Failed to initialize database:', err);
  process.exit(1);
});

export default app;

import { Router, Response } from 'express';
import { dbGet, dbAll } from '../database';
import { authenticateAdmin, AuthRequest } from '../middleware/auth';

const router = Router();

router.get('/stats', authenticateAdmin, (_req: AuthRequest, res: Response): void => {
  const totalCategories = (dbGet<any>('SELECT COUNT(*) as c FROM categories') || { c: 0 }).c;
  const totalPhotos = (dbGet<any>('SELECT COUNT(*) as c FROM media WHERE type = "photo"') || { c: 0 }).c;
  const totalVideos = (dbGet<any>('SELECT COUNT(*) as c FROM media WHERE type = "video"') || { c: 0 }).c;
  const totalEnquiries = (dbGet<any>('SELECT COUNT(*) as c FROM enquiries') || { c: 0 }).c;
  const newEnquiries = (dbGet<any>('SELECT COUNT(*) as c FROM enquiries WHERE status = "new"') || { c: 0 }).c;
  const recentEnquiries = dbAll('SELECT * FROM enquiries ORDER BY createdAt DESC LIMIT 5');
  const recentMedia = dbAll('SELECT m.*, c.name as categoryName FROM media m JOIN categories c ON m.categoryId = c.id ORDER BY m.uploadedAt DESC LIMIT 10');
  res.json({ totalCategories, totalPhotos, totalVideos, totalEnquiries, newEnquiries, recentEnquiries, recentMedia });
});

export default router;

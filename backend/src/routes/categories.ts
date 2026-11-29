import { Router, Response } from 'express';
import { dbAll, dbGet, dbRun } from '../database';
import { authenticateAdmin, AuthRequest } from '../middleware/auth';

const router = Router();

router.get('/', (_req, res: Response): void => {
  res.json(dbAll('SELECT * FROM categories WHERE isActive = 1 ORDER BY sortOrder'));
});

router.get('/:slug', (req, res: Response): void => {
  const category = dbGet('SELECT * FROM categories WHERE slug = ? AND isActive = 1', [req.params.slug]);
  if (!category) { res.status(404).json({ error: 'Category not found' }); return; }
  res.json(category);
});

router.put('/:id', authenticateAdmin, (req: AuthRequest, res: Response): void => {
  const { name, description, coverImage } = req.body;
  dbRun('UPDATE categories SET name=?, description=?, coverImage=? WHERE id=?', [name, description, coverImage, req.params.id]);
  res.json({ success: true });
});

export default router;

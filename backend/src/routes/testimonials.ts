import { Router, Response } from 'express';
import { dbAll, dbRun } from '../database';
import { authenticateAdmin, AuthRequest } from '../middleware/auth';

const router = Router();

router.get('/', (_req, res: Response): void => {
  res.json(dbAll('SELECT * FROM testimonials WHERE isActive = 1 ORDER BY createdAt DESC'));
});

router.post('/', authenticateAdmin, (req: AuthRequest, res: Response): void => {
  const { customerName, feedback, rating, photoUrl } = req.body;
  const result = dbRun('INSERT INTO testimonials (customerName, feedback, rating, photoUrl) VALUES (?,?,?,?)',
    [customerName, feedback, rating, photoUrl || null]);
  res.json({ success: true, id: result.lastInsertRowid });
});

router.put('/:id', authenticateAdmin, (req: AuthRequest, res: Response): void => {
  const { customerName, feedback, rating, photoUrl, isActive } = req.body;
  dbRun('UPDATE testimonials SET customerName=?, feedback=?, rating=?, photoUrl=?, isActive=? WHERE id=?',
    [customerName, feedback, rating, photoUrl, isActive ? 1 : 0, req.params.id]);
  res.json({ success: true });
});

router.delete('/:id', authenticateAdmin, (req: AuthRequest, res: Response): void => {
  dbRun('DELETE FROM testimonials WHERE id = ?', [req.params.id]);
  res.json({ success: true });
});

export default router;

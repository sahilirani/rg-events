import { Router, Request, Response } from 'express';
import { dbAll, dbRun } from '../database';
import { authenticateAdmin, AuthRequest } from '../middleware/auth';

const router = Router();

router.post('/', (req: Request, res: Response): void => {
  const { customerName, mobileNumber, email, eventType, eventDate, eventLocation, expectedBudget, additionalRequirements } = req.body;
  if (!customerName || !mobileNumber || !eventType) {
    res.status(400).json({ error: 'Name, mobile and event type are required' }); return;
  }
  const result = dbRun(
    'INSERT INTO enquiries (customerName, mobileNumber, email, eventType, eventDate, eventLocation, expectedBudget, additionalRequirements) VALUES (?,?,?,?,?,?,?,?)',
    [customerName, mobileNumber, email, eventType, eventDate, eventLocation, expectedBudget, additionalRequirements]
  );
  res.json({ success: true, id: result.lastInsertRowid, message: 'Enquiry submitted successfully! We will contact you shortly.' });
});

router.get('/', authenticateAdmin, (_req: AuthRequest, res: Response): void => {
  res.json(dbAll('SELECT * FROM enquiries ORDER BY createdAt DESC'));
});

router.put('/:id/status', authenticateAdmin, (req: AuthRequest, res: Response): void => {
  dbRun('UPDATE enquiries SET status = ? WHERE id = ?', [req.body.status, req.params.id]);
  res.json({ success: true });
});

router.delete('/:id', authenticateAdmin, (req: AuthRequest, res: Response): void => {
  dbRun('DELETE FROM enquiries WHERE id = ?', [req.params.id]);
  res.json({ success: true });
});

export default router;

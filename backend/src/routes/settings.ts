import { Router, Response } from 'express';
import { dbAll, dbRun } from '../database';
import { authenticateAdmin, AuthRequest } from '../middleware/auth';

const router = Router();

router.get('/', (_req, res: Response): void => {
  const rows = dbAll<{ key: string; value: string }>('SELECT key, value FROM site_settings');
  const settings: Record<string, string> = {};
  for (const row of rows) settings[row.key] = row.value;
  res.json(settings);
});

router.put('/', authenticateAdmin, (req: AuthRequest, res: Response): void => {
  const settings = req.body as Record<string, string>;
  for (const [key, value] of Object.entries(settings)) {
    dbRun("INSERT INTO site_settings (key, value) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value", [key, value]);
  }
  res.json({ success: true });
});

export default router;

import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { dbGet, dbRun } from '../database';
import { authenticateAdmin, AuthRequest } from '../middleware/auth';

const router = Router();

router.post('/login', (req: Request, res: Response): void => {
  const { email, password } = req.body;
  if (!email || !password) { res.status(400).json({ error: 'Email and password required' }); return; }

  const admin = dbGet<any>('SELECT * FROM admins WHERE email = ?', [email]);
  if (!admin || !bcrypt.compareSync(password, admin.password)) {
    res.status(401).json({ error: 'Invalid credentials' }); return;
  }

  const token = jwt.sign(
    { id: admin.id, email: admin.email },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: '7d' }
  );
  res.json({ token, admin: { id: admin.id, email: admin.email, name: admin.name } });
});

router.get('/me', authenticateAdmin, (req: AuthRequest, res: Response): void => {
  const admin = dbGet('SELECT id, email, name, createdAt FROM admins WHERE id = ?', [req.adminId]);
  res.json(admin);
});

export default router;

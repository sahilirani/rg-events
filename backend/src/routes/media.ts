import { Router, Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import { dbAll, dbGet, dbRun } from '../database';
import { authenticateAdmin, AuthRequest } from '../middleware/auth';
import { photoUpload, videoUpload, useCloudinary } from '../middleware/upload';

const router = Router();

router.get('/latest', (req: Request, res: Response): void => {
  const limit = parseInt(req.query.limit as string) || 12;
  const type = req.query.type as string;
  let sql = 'SELECT m.*, c.name as categoryName, c.slug as categorySlug FROM media m JOIN categories c ON m.categoryId = c.id';
  const params: any[] = [];
  if (type) { sql += ' WHERE m.type = ?'; params.push(type); }
  sql += ' ORDER BY m.uploadedAt DESC LIMIT ?';
  params.push(limit);
  res.json(dbAll(sql, params));
});

router.get('/category/:slug', (req: Request, res: Response): void => {
  const category = dbGet<any>('SELECT id FROM categories WHERE slug = ?', [req.params.slug]);
  if (!category) { res.status(404).json({ error: 'Category not found' }); return; }
  const { type } = req.query;
  let sql = 'SELECT * FROM media WHERE categoryId = ?';
  const params: any[] = [category.id];
  if (type === 'photo' || type === 'video') { sql += ' AND type = ?'; params.push(type); }
  sql += ' ORDER BY uploadedAt DESC';
  res.json(dbAll(sql, params));
});

router.post('/upload/photos/:categoryId', authenticateAdmin, photoUpload.array('photos', 20), (req: AuthRequest, res: Response): void => {
  const files = req.files as Express.Multer.File[];
  if (!files || !files.length) { res.status(400).json({ error: 'No files uploaded' }); return; }
  const { categoryId } = req.params;
  const { title, caption, eventDate } = req.body;
  const ids: number[] = [];
  for (const file of files) {
    // Cloudinary gives us file.path as the full URL; local gives filename
    const url = useCloudinary ? (file as any).path : `/uploads/photos/${file.filename}`;
    const result = dbRun('INSERT INTO media (categoryId, type, url, title, caption, eventDate) VALUES (?,?,?,?,?,?)',
      [categoryId, 'photo', url, title || file.originalname, caption || '', eventDate || null]);
    ids.push(result.lastInsertRowid);
  }
  res.json({ success: true, count: files.length, ids });
});

router.post('/upload/videos/:categoryId', authenticateAdmin, videoUpload.array('videos', 5), (req: AuthRequest, res: Response): void => {
  const files = req.files as Express.Multer.File[];
  if (!files || !files.length) { res.status(400).json({ error: 'No files uploaded' }); return; }
  const { categoryId } = req.params;
  const { title, caption, eventDate } = req.body;
  const ids: number[] = [];
  for (const file of files) {
    // Cloudinary gives us file.path as the full URL; local gives filename
    const url = useCloudinary ? (file as any).path : `/uploads/videos/${file.filename}`;
    const result = dbRun('INSERT INTO media (categoryId, type, url, title, caption, eventDate) VALUES (?,?,?,?,?,?)',
      [categoryId, 'video', url, title || file.originalname, caption || '', eventDate || null]);
    ids.push(result.lastInsertRowid);
  }
  res.json({ success: true, count: files.length, ids });
});

router.delete('/:id', authenticateAdmin, (req: AuthRequest, res: Response): void => {
  const media = dbGet<any>('SELECT * FROM media WHERE id = ?', [req.params.id]);
  if (!media) { res.status(404).json({ error: 'Media not found' }); return; }
  const filePath = path.join(__dirname, '../../../', media.url);
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  dbRun('DELETE FROM media WHERE id = ?', [req.params.id]);
  res.json({ success: true });
});

router.put('/:id', authenticateAdmin, (req: AuthRequest, res: Response): void => {
  const { title, caption, eventDate } = req.body;
  dbRun('UPDATE media SET title=?, caption=?, eventDate=? WHERE id=?', [title, caption, eventDate, req.params.id]);
  res.json({ success: true });
});

export default router;

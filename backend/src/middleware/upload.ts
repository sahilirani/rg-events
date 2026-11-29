import multer from 'multer';
import path from 'path';
import fs from 'fs';

function makeDiskStorage(folder: string) {
  return multer.diskStorage({
    destination: (_req, _file, cb) => {
      const dir = path.join(process.cwd(), 'uploads', folder);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      cb(null, dir);
    },
    filename: (_req, file, cb) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
      cb(null, uniqueSuffix + path.extname(file.originalname));
    },
  });
}

const photoFilter = (_req: Express.Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) cb(null, true);
  else cb(new Error('Invalid file type. Allowed: .jpg .jpeg .png .webp'));
};

const videoFilter = (_req: Express.Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (['.mp4', '.webm', '.mov'].includes(ext)) cb(null, true);
  else cb(new Error('Invalid file type. Allowed: .mp4 .webm .mov'));
};

export const photoUpload = multer({
  storage: makeDiskStorage('photos'),
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: photoFilter,
});

export const videoUpload = multer({
  storage: makeDiskStorage('videos'),
  limits: { fileSize: 500 * 1024 * 1024 },
  fileFilter: videoFilter,
});

export const useCloudinary = false;

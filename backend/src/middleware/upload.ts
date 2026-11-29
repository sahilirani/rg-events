import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Use Cloudinary if env vars are set, else fall back to local disk
const useCloudinary = !!(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET);

function makeCloudinaryStorage(resourceType: 'image' | 'video') {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const cloudinary = require('cloudinary').v2;
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { CloudinaryStorage } = require('multer-storage-cloudinary');
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
  return new CloudinaryStorage({
    cloudinary,
    params: {
      folder: 'rg-events',
      resource_type: resourceType,
      allowed_formats: resourceType === 'image'
        ? ['jpg', 'jpeg', 'png', 'webp']
        : ['mp4', 'webm', 'mov'],
    },
  });
}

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

const photoFileFilter = (_req: Express.Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) cb(null, true);
  else cb(new Error('Invalid file type. Allowed: .jpg .jpeg .png .webp'));
};

const videoFileFilter = (_req: Express.Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (['.mp4', '.webm', '.mov'].includes(ext)) cb(null, true);
  else cb(new Error('Invalid file type. Allowed: .mp4 .webm .mov'));
};

export const photoUpload = multer({
  storage: useCloudinary ? makeCloudinaryStorage('image') : makeDiskStorage('photos'),
  limits: { fileSize: 20 * 1024 * 1024 },
  fileFilter: photoFileFilter,
});

export const videoUpload = multer({
  storage: useCloudinary ? makeCloudinaryStorage('video') : makeDiskStorage('videos'),
  limits: { fileSize: 500 * 1024 * 1024 },
  fileFilter: videoFileFilter,
});

export { useCloudinary };

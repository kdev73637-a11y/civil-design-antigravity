// utils/upload.js
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { v2 as cloudinary } from 'cloudinary';

// Ensure local uploads directory exists
const uploadDir = './uploads';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Setup local storage engine
const localStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: localStorage,
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png|webp|gif/;
    const mimetype = filetypes.test(file.mimetype);
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());

    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Only images are allowed (jpg, jpeg, png, webp, gif)'));
  },
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

// Cloudinary Uploader function (optional)
export async function uploadToMediaService(file) {
  if (process.env.CLOUDINARY_URL) {
    try {
      // Configure Cloudinary if URL is present
      // Format: cloudinary://key:secret@cloudname
      const url = process.env.CLOUDINARY_URL;
      const match = url.match(/cloudinary:\/\/([^:]+):([^@]+)@(.+)/);
      if (match) {
        cloudinary.config({
          api_key: match[1],
          api_secret: match[2],
          cloud_name: match[3],
          secure: true
        });

        const result = await cloudinary.uploader.upload(file.path, {
          folder: 'ujjwal-interiors'
        });
        
        // Remove file locally since it's uploaded to Cloudinary
        try {
          fs.unlinkSync(file.path);
        } catch (err) {
          console.error('Failed to delete temporary local file:', err);
        }
        
        return result.secure_url;
      }
    } catch (error) {
      console.error('Cloudinary upload error, falling back to local path:', error);
    }
  }

  // Fallback to local server path
  // In development, the front-end references http://localhost:5000/uploads/filename
  const relativePath = `/uploads/${file.filename}`;
  return relativePath;
}

export default upload;

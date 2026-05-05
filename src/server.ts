import express, { Request, Response } from 'express';
import { uploadService } from './s3-uploader.service';
import 'dotenv/config';

const app = express();
const PORT = process.env.PORT || 3000;

app.post(
  '/upload',
  uploadService.single('file'),
  (req: Request, res: Response) => {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    return res
      .status(200)
      .json({ message: 'File uploaded successfully', file: req.file });
  },
);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

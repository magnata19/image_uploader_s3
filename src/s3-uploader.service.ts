import multer from 'multer';
import multers3 from 'multer-s3';
import { S3Client } from '@aws-sdk/client-s3';
import 'dotenv/config';

const AWS_REGION: string | undefined = process.env.AWS_REGION;
const BUCKET_NAME: string | undefined = process.env.S3_BUCKET_NAME;
const s3 = new S3Client({ region: AWS_REGION! });

export const uploadService = multer({
  storage: multers3({
    s3: s3,
    bucket: BUCKET_NAME!,
    key: function (req, file, cb) {
      cb(null, Date.now().toString() + file.originalname);
    },
  }),
});

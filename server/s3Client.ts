import "dotenv/config";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";;

const s3 = new S3Client({
  endpoint: process.env.AWS_ENDPOINT_URL_S3,
  region: process.env.AWS_REGION,
  forcePathStyle: true,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!
  }
});

export default s3;

// const bucket = book;
// const key = 

// await s3.send(new PutObjectCommand({ Bucket: bucket, Key: key, Body: "Hello World!" }));

// const url = await getSignedUrl(s3, new GetObjectCommand({ Bucket: bucket, Key: key }), { expiresIn: 3600 });
// console.log(`[view] ${url}`);
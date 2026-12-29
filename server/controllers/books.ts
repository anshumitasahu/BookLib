import type { Request, Response } from "express";
import type { CreateBookProps } from "../shared/books.model";
import { prisma } from "../prisma/prismaClient"; import { randomUUID } from "crypto";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import s3 from "../s3Client";
import path from "path";

export const PostBooks = async (req: Request, res: Response) => {
  try {
    const { name, author, categoryIds, rating } = req.body as CreateBookProps;

    if (!req.file) throw new Error("Cover image is required");

    const coverImage = req.file?.buffer

    const extension = path.extname(req.file.originalname);
    const id = randomUUID();

    const key = `covers/${id}${extension}`
    const bucket = process.env.AWS_BUCKET_NAME;

    const command = new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: coverImage,
      ContentType: req.file?.mimetype
    })

    await s3.send(command);

    const endpoint = process.env.AWS_ENDPOINT_URL_S3;

    const publicUrl = `${endpoint}/${bucket}/${key}`;

    const postBooks = await prisma.book.create({
      data: {
        author,
        name,
        rating,
        coverImage: publicUrl,
        categories: {
          connect: categoryIds.map((id: number) => ({ id }))
        }
      }
    })

    return res.status(200).json({
      success: true,
      message: "Posted Book",
      data: postBooks
    })
  } catch (error) {
    console.log(error, "PostBooks")

    return res.status(500).json({
      success: false,
      message: "internal Error: PostBooks",
      data: error
    })
  }
}

export const GetBooks = async (req: Request, res: Response) => {
  try {
    const getBooks = await prisma.book.findMany()

    return res.status(200).json({
      success: true,
      message: "fetched all books",
      data: getBooks
    })
  } catch (error) {
    console.log(error, "GetBooks")

    return res.status(500).json({
      success: false,
      message: "internal Error: GetBooks",
      data: error
    })
  }
}

export const GetBooksByCategories = async (req: Request, res: Response) => {
  try {
    const categoryIds = Number(req.params.id);

    if (Number.isNaN(categoryIds)) {
      return res.status(400).json({ message: "Invalid category ID" });
    }

    const getBooks = await prisma.book.findMany({
      where: {
        categories: {
          some: { id: categoryIds }
        }
      }
    });

    return res.status(200).json({
      success: true,
      message: "fetched all books",
      data: getBooks
    })
  } catch (error) {
    console.log(error, "GetBooksByCategories")

    return res.status(500).json({
      success: false,
      message: "internal Error: GetBooksByCategories",
      data: error
    })
  }
}
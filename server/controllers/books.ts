import type { Request, Response } from "express";
import type { CreateBookProps } from "../shared/books.model";
import { prisma } from "../prisma/prismaClient"; import { randomUUID } from "crypto";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import s3 from "../s3Client";
import path from "path";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export const PostCoverImage = async (req: Request, res: Response) => {
  try {
    const { filename, mimetype } = req.body;
    const extension = path.extname(filename)

    const id = randomUUID();

    const key = `covers/${id}${extension}`
    const bucket = process.env.AWS_BUCKET_NAME;

    const command = new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      ContentType: mimetype
    })

    const url = await getSignedUrl(s3, command, { expiresIn: 60 })

    return res.status(200).json({
      success: true,
      message: "Posted Book cover",
      data: {
        url,
        key
      }
    })
  } catch (error) {
    console.log(error, "PostCoverImage")

    return res.status(500).json({
      success: false,
      message: "internal Error: PostCoverImage",
      data: error
    })
  }
}

export const PostBooks = async (req: Request, res: Response) => {
  try {
    const { name, author, categoryIds, rating, key } = req.body as CreateBookProps;

    const postBooks = await prisma.book.create({
      data: {
        author,
        name,
        rating,
        key,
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
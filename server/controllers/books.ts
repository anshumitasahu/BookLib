import type { Request, Response } from "express";
import type { CreateBookProps } from "../shared/books.model";
import { prisma } from "../prisma/prismaClient";

export const PostBooks = async (req: Request, res: Response) => {
  try {
    const { name, author, categoryIds, rating, coverImage } = req.body as CreateBookProps;

    const postBooks = await prisma.book.create({
      data: {
        author,
        name,
        rating,
        coverImage,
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
import type { Request, Response } from "express";
import { prisma } from "../prisma/prismaClient";
import type { CreateChapterProps } from "../shared/chapters.models";

export const PostChapters = async (req: Request, res: Response) => {
  try {
    const bookId = Number(req.params.id);
    const { name, number, title, context } = req.body as CreateChapterProps;

    if (!bookId) {
      return console.log('bookId null')
    }

    const postChapters = await prisma.chapter.create({
      data: {
        name, number, title, context, bookId
      }
    })

    return res.status(200).json({
      success: true,
      message: "Posted chapter",
      data: postChapters
    })
  } catch (error) {
    console.log(error, "PostChapters")
    return res.status(500).json({
      success: false,
      message: "internal Error: PostChapters",
      data: error
    })
  }
}

export const GetChapters = async (req: Request, res: Response) => {
  try {
    const bookId = Number(req.params.id);

    if (!bookId) {
      return console.log('bookId null')
    }

    const getBook = await prisma.book.findUnique({
      where: { id: bookId },
      include: {
        chapters: {
          orderBy: { number: "asc" }
        }
      }
    });

    return res.status(200).json({
      success: true,
      message: "Book fetched successfully",
      data: getBook
    });

  } catch (error) {
    console.log(error, "GetBooks");

    return res.status(500).json({
      success: false,
      message: "Internal server error",
      data: null
    });
  }
};
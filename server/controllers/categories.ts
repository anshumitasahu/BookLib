import type { Request, Response } from "express";
import { prisma } from "../prisma/prismaClient";

export const PostCategories = async (req: Request, res: Response) => {
  try {
    const { category } = req.body

    const postCategories = await prisma.categories.create({
      data: {
        category
      }
    })

    return res.status(200).json({
      success: true,
      message: "Posted all categories",
      data: null
    })
  } catch (error) {
    console.log(error, "PostCategories")
    return res.status(500).json({
      success: false,
      message: "internal Error: PostCategories",
      data: error
    })
  }
}

export const GetCategories = async (req: Request, res: Response) => {
  try {
    const getCategories = await prisma.categories.findMany();

    return res.status(200).json({
      success: true,
      message: "Fetched all categories",
      data: getCategories
    })
  } catch (error) {
    console.log(error, "GetCategories")
    return res.status(500).json({
      success: false,
      message: "internal Error: GetCategories",
      data: error
    })
  }
}
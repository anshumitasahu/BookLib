
import type { Request, Response, NextFunction } from "express";
import { ZodObject } from "zod";

export function verifyInput(schema: ZodObject) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      if (req.body.rating !== undefined) {
        req.body.rating = Number(req.body.rating);
      }

      if (req.body.categoryIds !== undefined) {
        req.body.categoryIds = JSON.parse(req.body.categoryIds);
      }
      const parsedData = schema.safeParse(req.body);

      if (!parsedData.success) {
        return res.status(400).json({
          success: false,
          message: "Input verification failed",
          errors: parsedData.error.flatten(),
        });
      }

      console.log("Verification successful");

      req.body = parsedData.data;

      next();
    } catch (error) {
      console.error(error);

      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  };
}


import type { Request, Response, NextFunction } from "express";
import { ZodObject } from "zod";

export function verifyInput(schema: ZodObject) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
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

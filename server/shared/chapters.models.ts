import z from "zod";

export const CreateChapter = z.object({
  number: z.number().int().positive(),
  title: z.string().min(1),
  context: z.string().min(1),
  bookId: z.number()
});

export type CreateChapterProps = z.infer<typeof CreateChapter>;
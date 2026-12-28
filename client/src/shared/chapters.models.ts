import z from "zod";

export const CreateChapter = z.object({
  number: z.number(),
  title: z.string(),
  context: z.string(),
  bookId: z.number()
});

export type CreateChapterProps = z.infer<typeof CreateChapter>;
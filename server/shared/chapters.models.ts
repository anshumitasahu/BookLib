import z from "zod";

export const CreateChapter = z.object({
  name: z.string().min(1),
  number: z.number().int().positive(),
  title: z.string().min(1),
  context: z.string().min(1)
});

export type CreateChapterProps = z.infer<typeof CreateChapter>;
import z from 'zod';

export const CreateBook = z.object({
  name: z.string().min(1),
  author: z.string().min(1),
});

export type CreateBookProps = z.infer<typeof CreateBook> 
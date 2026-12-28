import z, { number } from 'zod';

export const CreateBook = z.object({
  name: z.string().min(1),
  author: z.string().min(1),
  rating: z.number().min(1).max(5),
  categoryIds: z.array(z.number()).min(1),
  coverImage: z.string().nullable().optional()
});

export type CreateBookProps = z.infer<typeof CreateBook> 
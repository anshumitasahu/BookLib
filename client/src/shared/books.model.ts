import z from 'zod';

export const CreateBooks = z.object({
  id: z.number().optional(),
  name: z.string(),
  author: z.string(),
  rating: z.number().min(1).max(5),
  categoryIds: z.array(z.number()),
  coverImage: z
    .instanceof(File, { message: "Cover image is required" })
});

export type CreateBookProps = z.infer<typeof CreateBooks>
// client side
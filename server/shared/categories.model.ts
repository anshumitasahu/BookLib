import z from "zod";

export const Categories = z.object({
  category: z.string().min(1)
});

export type CreateCategoriesProps = z.infer<typeof Categories>
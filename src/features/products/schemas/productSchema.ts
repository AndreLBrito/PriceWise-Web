import { z } from 'zod';

const optionalUrl = z
  .string()
  .trim()
  .optional()
  .or(z.literal(''))
  .refine((value) => !value || z.string().url().safeParse(value).success, {
    message: 'Informe uma URL válida.',
  });

export const productSchema = z.object({
  name: z.string().trim().min(1, 'Informe o nome do produto.'),
  description: z.string().trim().optional(),
  brand: z.string().trim().optional(),
  category: z.string().trim().optional(),
  productUrl: z.string().trim().url('Informe a URL do produto.'),
  imageUrl: optionalUrl,
});

export type ProductFormData = z.infer<typeof productSchema>;

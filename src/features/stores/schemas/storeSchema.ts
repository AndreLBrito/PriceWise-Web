import { z } from 'zod';

const optionalUrl = z
  .string()
  .trim()
  .optional()
  .or(z.literal(''))
  .refine((value) => !value || z.string().url().safeParse(value).success, {
    message: 'Informe uma URL válida.',
  });

export const storeSchema = z.object({
  name: z.string().trim().min(1, 'Informe o nome da loja.'),
  baseUrl: z.string().trim().url('Informe a URL base da loja.'),
  logoUrl: optionalUrl,
});

export type StoreFormData = z.infer<typeof storeSchema>;

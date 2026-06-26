import { z } from 'zod';

const optionalUrl = z
  .string()
  .trim()
  .optional()
  .or(z.literal(''))
  .refine((value) => !value || z.string().url().safeParse(value).success, {
    message: 'Informe uma URL válida.',
  });

export const priceHistorySchema = z.object({
  productId: z.string().min(1, 'Selecione um produto.'),
  storeId: z.string().min(1, 'Selecione uma loja.'),
  price: z.coerce.number().positive('Informe um preço maior que zero.'),
  currency: z.string().trim().min(3, 'Informe a moeda.').max(3, 'Use o código de 3 letras.'),
  capturedAt: z.string().optional(),
  sourceUrl: optionalUrl,
});

export type PriceHistoryFormData = z.infer<typeof priceHistorySchema>;

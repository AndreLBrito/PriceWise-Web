import { z } from 'zod';

export const priceAlertSchema = z.object({
  productId: z.string().min(1, 'Selecione um produto.'),
  targetPrice: z.coerce.number().positive('Informe um preço alvo maior que zero.'),
});

export type PriceAlertFormData = z.infer<typeof priceAlertSchema>;

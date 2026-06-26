import { z } from 'zod';

export const notificationChannelSchema = z
  .object({
    type: z.enum(['Webhook', 'Email'], {
      required_error: 'Selecione o tipo do canal.',
    }),
    name: z.string().trim().min(1, 'Informe o nome do canal.'),
    destination: z.string().trim().min(1, 'Informe o destino.'),
  })
  .superRefine((data, context) => {
    if (data.type === 'Webhook' && !z.string().url().safeParse(data.destination).success) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Para Webhook, informe uma URL válida.',
        path: ['destination'],
      });
    }

    if (data.type === 'Email' && !z.string().email().safeParse(data.destination).success) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Para Email, informe um e-mail válido.',
        path: ['destination'],
      });
    }
  });

export type NotificationChannelFormData = z.infer<typeof notificationChannelSchema>;

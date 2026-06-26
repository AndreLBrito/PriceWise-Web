import { cn } from '@/utils/cn';

type FeedbackTone = 'success' | 'error';

type FeedbackMessageProps = {
  message: string;
  tone?: FeedbackTone;
};

const tones: Record<FeedbackTone, string> = {
  error: 'border-red-200 bg-red-50 text-red-700',
  success: 'border-brand-100 bg-brand-50 text-brand-700',
};

export function FeedbackMessage({ message, tone = 'success' }: FeedbackMessageProps) {
  return (
    <div className={cn('rounded-md border px-4 py-3 text-sm font-medium', tones[tone])}>
      {message}
    </div>
  );
}

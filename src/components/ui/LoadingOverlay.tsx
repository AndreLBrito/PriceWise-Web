import { Loading } from './Loading';

type LoadingOverlayProps = {
  isLoading: boolean;
  label?: string;
};

export function LoadingOverlay({ isLoading, label }: LoadingOverlayProps) {
  if (!isLoading) {
    return null;
  }

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/70 backdrop-blur-sm">
      <Loading label={label} />
    </div>
  );
}

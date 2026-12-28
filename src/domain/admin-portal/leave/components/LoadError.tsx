interface LoadErrorProps {
  message: string;
  onRetry: () => void;
}

function LoadError({ message, onRetry }: LoadErrorProps) {
  return (
    <div
      role="alert"
      className="flex items-center justify-between gap-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
    >
      {message}
      <button type="button" onClick={onRetry} className="shrink-0 font-semibold underline">
        Try again
      </button>
    </div>
  );
}

export default LoadError;

export function LoadingSpinner({ size = "default" }: { size?: "sm" | "default" | "lg" }) {
  const sizeClasses = {
    sm: "h-4 w-4 border-2",
    default: "h-8 w-8 border-3",
    lg: "h-12 w-12 border-4"
  };

  return (
    <div className={`${sizeClasses[size]} animate-spin rounded-full border-purple-500 border-t-transparent`}></div>
  );
}

export function LoadingScreen({ message = "Loading..." }: { message?: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-800">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="h-16 w-16 animate-spin rounded-full border-4 border-purple-500 border-t-transparent"></div>
          <div className="absolute inset-0 h-16 w-16 animate-ping rounded-full border-4 border-purple-300 opacity-20"></div>
        </div>
        <p className="text-sm font-medium text-gray-600 dark:text-gray-400 animate-pulse">{message}</p>
      </div>
    </div>
  );
}
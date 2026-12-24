import type { ReactNode } from "react";

type Variant = "info" | "success" | "error";

interface StatusBannerProps {
  variant?: Variant;
  title: string;
  children?: ReactNode;
  onDismiss?: () => void;
  dismissLabel?: string;
  dir?: "ltr" | "rtl";
}

const styles: Record<Variant, string> = {
  info: "bg-blue-50 text-blue-900 border-blue-700",
  success: "bg-green-50 text-green-900 border-green-700",
  error: "bg-red-50 text-red-900 border-red-700",
};

export function StatusBanner({
  variant = "info",
  title,
  children,
  onDismiss,
  dismissLabel = "Dismiss",
  dir,
}: StatusBannerProps) {
  return (
    <div
      dir={dir}
      role={variant === "error" ? "alert" : "status"}
      className={`flex w-full items-start gap-3 border-s-4 p-3 text-sm sm:p-4 ${styles[variant]}`}
    >
      <div className="min-w-0 flex-1">
        <p className="font-semibold">{title}</p>
        {children && <div className="mt-1 break-words">{children}</div>}
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label={dismissLabel}
          className="min-h-8 min-w-8 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-current"
        >
          <span aria-hidden="true">×</span>
        </button>
      )}
    </div>
  );
}

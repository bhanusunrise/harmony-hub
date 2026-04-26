import { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description?: string;

  /*
    Right-side actions (existing behavior)
  */
  actions?: ReactNode;

  /*
    Optional center content (e.g., search bar)
  */
  center?: ReactNode;
}

export function PageHeader({
  title,
  description,
  actions,
  center,
}: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between animate-reveal-up">
      {/* Left: Title + Description */}
      <div className="min-w-0">
        <h1 className="text-2xl font-semibold text-foreground truncate">
          {title}
        </h1>
        {description && (
          <p className="mt-1 text-sm text-muted-foreground">
            {description}
          </p>
        )}
      </div>

      {/* Middle: Optional center content (e.g., search) */}
      {center && (
        <div className="w-full sm:w-auto flex justify-start sm:justify-center">
          {center}
        </div>
      )}

      {/* Right: Actions */}
      {actions && (
        <div className="flex gap-2 justify-start sm:justify-end">
          {actions}
        </div>
      )}
    </div>
  );
}
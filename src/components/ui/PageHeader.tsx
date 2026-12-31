import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  description: string;
  /* Tabs or buttons, shown on the right. */
  children?: ReactNode;
}

function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <div>
        <h1 className="text-3xl font-semibold text-ink">{title}</h1>
        <p className="mt-1.5 text-sm text-body">{description}</p>
      </div>
      {children && <div className="flex flex-wrap items-center gap-3">{children}</div>}
    </div>
  );
}

export default PageHeader;

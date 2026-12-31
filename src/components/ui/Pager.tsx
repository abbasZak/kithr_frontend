import { buttonClass } from './styles.ts';

interface PagerProps {
  /* What is being counted, such as "24 people". */
  summary: string;
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

function Pager({ summary, page, totalPages, onChange }: PagerProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-4">
      <p role="status" className="text-sm text-muted">
        {summary}
        {totalPages > 1 && `, page ${page} of ${totalPages}`}
      </p>
      {totalPages > 1 && (
        <div className="flex gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onChange(page - 1)}
            className={buttonClass('secondary')}
          >
            Previous
          </button>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => onChange(page + 1)}
            className={buttonClass('secondary')}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default Pager;

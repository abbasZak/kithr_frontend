import { ChevronLeft, ChevronRight } from 'lucide-react';

interface AttendanceDatePickerProps {
  date: string;
  today: string;
  onChange: (date: string) => void;
  onPrevious: () => void;
  onNext: () => void;
}

const arrowClass =
  'flex h-10 w-10 items-center justify-center text-body transition hover:bg-mist ' +
  'hover:text-ink disabled:cursor-not-allowed disabled:opacity-40';

function AttendanceDatePicker({
  date,
  today,
  onChange,
  onPrevious,
  onNext,
}: AttendanceDatePickerProps) {
  const isToday = date === today;

  return (
    <div className="flex items-center gap-3">
      {!isToday && (
        <button
          type="button"
          onClick={() => onChange(today)}
          className="text-sm font-semibold text-leaf hover:underline"
        >
          Today
        </button>
      )}
      <div className="flex items-center overflow-hidden rounded-lg border border-line bg-white">
        <button type="button" onClick={onPrevious} aria-label="Previous day" className={arrowClass}>
          <ChevronLeft size={18} />
        </button>
        <input
          type="date"
          value={date}
          max={today}
          onChange={(event) => onChange(event.target.value)}
          aria-label="Attendance date"
          className="h-10 border-x border-line px-3 text-sm font-medium text-ink outline-none focus:bg-mint/10"
        />
        <button
          type="button"
          onClick={onNext}
          disabled={isToday}
          aria-label="Next day"
          className={arrowClass}
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

export default AttendanceDatePicker;

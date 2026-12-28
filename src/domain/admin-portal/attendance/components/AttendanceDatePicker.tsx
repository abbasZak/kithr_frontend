import { ChevronLeft, ChevronRight } from 'lucide-react';

interface AttendanceDatePickerProps {
  date: string;
  today: string;
  onChange: (date: string) => void;
  onPrevious: () => void;
  onNext: () => void;
}

const arrowClass =
  'flex h-10 w-10 items-center justify-center text-[#475569] transition hover:bg-[#F1F5F9] ' +
  'hover:text-[#142D4E] disabled:cursor-not-allowed disabled:opacity-40';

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
          className="text-sm font-semibold text-[#0B7A53] hover:underline"
        >
          Today
        </button>
      )}
      <div className="flex items-center overflow-hidden rounded-lg border border-[#CBD5E1] bg-white">
        <button type="button" onClick={onPrevious} aria-label="Previous day" className={arrowClass}>
          <ChevronLeft size={18} />
        </button>
        <input
          type="date"
          value={date}
          max={today}
          onChange={(event) => onChange(event.target.value)}
          aria-label="Attendance date"
          className="h-10 border-x border-[#E2E8F0] px-3 text-sm font-medium text-[#142D4E] outline-none focus:bg-[#F0FDFA]"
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

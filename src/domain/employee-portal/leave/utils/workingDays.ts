import { addDays, isWeekend } from '../../../admin-portal/leave/utils/leaveCalendar';
import { parseDate } from '../../../admin-portal/leave/utils/leaveFormat';

/* Monday to Friday, including both days. The backend decides the real total with the
   same rule: countWorkingDays in utils/workingDays.js. */
export const countWorkingDays = (start: string, end: string) => {
  const day = parseDate(start);
  const last = parseDate(end);
  let days = 0;

  // The backend refuses more than a year, so there is no need to count further
  for (let i = 0; day <= last && i <= 366; i += 1) {
    if (day.getDay() !== 0 && day.getDay() !== 6) days += 1;
    day.setDate(day.getDate() + 1);
  }
  return days;
};

/* The last day of leave when it starts on `start` and takes this many working days. */
export const getLastDay = (start: string, workingDays: number) => {
  let day = start;
  let left = isWeekend(day) ? workingDays : workingDays - 1;

  while (left > 0) {
    day = addDays(day, 1);
    if (!isWeekend(day)) left -= 1;
  }
  return day;
};

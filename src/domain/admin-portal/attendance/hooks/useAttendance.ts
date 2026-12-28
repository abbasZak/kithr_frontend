import { useState, useEffect, useMemo } from 'react';
import { addDays, getToday } from '../../leave/utils/leaveCalendar.ts';
import { getAttendanceData } from '../services/AttendanceService.ts';
import type { Arrival, Attendance } from '../types/AttendanceType.ts';
import { getArrival } from '../utils/attendanceDay.ts';
import { exportAttendance } from '../utils/attendanceFormat.ts';

export type ArrivalFilter = Arrival | 'all';

export function useAttendance() {
  // The day that was asked for. A new object triggers a reload.
  const [query, setQuery] = useState(() => ({ date: getToday() }));
  // Keeps the date with its records, so one day's rows never show under another
  const [result, setResult] = useState<{ date: string; records: Attendance[] } | null>(null);
  const [loadError, setLoadError] = useState('');
  const [search, setSearch] = useState('');
  const [arrival, setArrival] = useState<ArrivalFilter>('all');
  const [selectedRecord, setSelectedRecord] = useState<Attendance | null>(null);

  const { date } = query;
  const today = getToday();

  useEffect(() => {
    let active = true;

    getAttendanceData(query.date)
      .then((response) => {
        if (!active) return;
        setResult({ date: query.date, records: response.attendance });
        setLoadError('');
      })
      .catch((err) => {
        console.error('Failed to load attendance records:', err);
        if (active) {
          setLoadError('Unable to load attendance records.');
        }
      });

    return () => {
      active = false;
    };
  }, [query]);

  const records = result?.date === date ? result.records : null;

  const counts = useMemo(() => {
    const totals: Record<ArrivalFilter, number> = { all: 0, 'on-time': 0, late: 0, absent: 0 };
    records?.forEach((record) => {
      totals.all += 1;
      totals[getArrival(record)] += 1;
    });
    return totals;
  }, [records]);

  const filteredRecords = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase();

    return (records ?? []).filter((record) => {
      const matchesSearch =
        record.employee_name.toLocaleLowerCase().includes(normalizedSearch) ||
        (record.department_name ?? '').toLocaleLowerCase().includes(normalizedSearch);
      return matchesSearch && (arrival === 'all' || getArrival(record) === arrival);
    });
  }, [records, search, arrival]);

  const changeDate = (value: string) => {
    // The date input sends an empty value when it is cleared
    if (!value || value > today) return;
    setLoadError('');
    setQuery({ date: value });
  };

  return {
    records,
    filteredRecords,
    counts,
    loadError,
    reload: () => changeDate(date),
    date,
    today,
    isToday: date === today,
    changeDate,
    showPreviousDay: () => changeDate(addDays(date, -1)),
    showNextDay: () => changeDate(addDays(date, 1)),
    search,
    setSearch,
    arrival,
    setArrival,
    selectedRecord,
    setSelectedRecord,
    handleExport: () => exportAttendance(filteredRecords, date),
  };
}

import { useApiData } from '../../shared/hooks/useApiData';
import { getMyLeaveBalances, getMyLeaveRequests } from '../service/leaveService';

export const useMyLeaveBalances = (year: string) =>
  useApiData(getMyLeaveBalances, year, 'Unable to load your leave balances. Please try again.');

export const useMyLeaveRequests = () =>
  useApiData(getMyLeaveRequests, 'mine', 'Unable to load your leave requests. Please try again.');

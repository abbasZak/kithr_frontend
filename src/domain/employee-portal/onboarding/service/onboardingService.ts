import axios from 'axios';
import api from '@/services/api.ts';
import type { EmployeeDetails } from '@/config/globalTypes/EmployeeDetails.ts';

/* False when this login has no employee record yet. Other errors are thrown. */
export const hasEmployeeRecord = async (): Promise<boolean> => {
  try {
    await api.get('/me');
    return true;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) return false;
    throw error;
  }
};

export const createMyEmployeeRecord = async (input: {
  phone: string;
  departmentId: number | null;
  details: EmployeeDetails;
}) => {
  await api.post('/me/onboard', input);
};

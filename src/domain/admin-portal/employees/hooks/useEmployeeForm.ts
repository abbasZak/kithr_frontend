import { useState } from 'react';
import { createEmployee, getErrorMessage, updateEmployee } from '../service/employeeService';
import type { Employee } from '../types/employee';

interface UseEmployeeFormOptions {
  /* Leave out to add a new employee. */
  employee?: Employee;
  onSaved: (message: string) => void;
}

export function useEmployeeForm({ employee, onSaved }: UseEmployeeFormOptions) {
  const [name, setName] = useState(employee?.name ?? '');
  const [email, setEmail] = useState(employee?.email ?? '');
  const [phone, setPhone] = useState(employee?.phone ?? '');
  const [departmentId, setDepartmentId] = useState(String(employee?.departmentId ?? ''));
  const [status, setStatus] = useState(employee?.status);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    const input = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      departmentId: Number(departmentId),
    };

    try {
      if (employee) {
        await updateEmployee(employee.id, {
          ...input,
          status: status === employee.status ? undefined : status,
        });
        onSaved(`${input.name} was updated.`);
      } else {
        await createEmployee(input);
        onSaved(`${input.name} was invited.`);
      }
    } catch (error) {
      setSubmitError(getErrorMessage(error, 'Unable to save this employee. Please try again.'));
      setIsSubmitting(false);
    }
  };

  return {
    name,
    setName,
    email,
    setEmail,
    phone,
    setPhone,
    departmentId,
    setDepartmentId,
    status,
    setStatus,
    isSubmitting,
    submitError,
    handleSubmit,
  };
}

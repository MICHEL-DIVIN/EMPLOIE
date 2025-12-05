import React, { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react';

import { JOB_OPTIONS } from '@/constants/jobs';
import { createEmployee, fetchEmployees } from '@/services/employees-api';

export type JobKey = string;

export type Employee = {
  id: string;
  lastName: string;
  firstName: string;
  nationality: string;
  phone: string;
  address: string;
  job: JobKey;
};

export type JobStat = {
  key: JobKey;
  label: string;
  count: number;
};

type EmployeesContextValue = {
  employees: Employee[];
  jobStats: JobStat[];
  isLoading: boolean;
  error: string | null;
  lastCreatedEmployeeId: string | null;
  lastCreatedJob: JobKey | null;
  addEmployee: (payload: Omit<Employee, 'id'>) => Promise<void>;
  currentEmployee: Employee | null;
};

const EmployeesContext = createContext<EmployeesContextValue | undefined>(undefined);

const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: '1',
    lastName: 'Ngassa',
    firstName: 'Paul',
    nationality: 'Camerounaise',
    phone: '237670000001',
    address: 'Douala, Bonapriso',
    job: 'chauffeur',
  },
  {
    id: '2',
    lastName: 'Moukoko',
    firstName: 'Clarisse',
    nationality: 'Camerounaise',
    phone: '237670000002',
    address: 'Yaoundé, Omnisport',
    job: 'menagere',
  },
  {
    id: '3',
    lastName: 'Ewodo',
    firstName: 'Jean',
    nationality: 'Camerounaise',
    phone: '237670000003',
    address: 'Douala, Deido',
    job: 'sentinelle',
  },
];

export function EmployeesProvider({ children }: { children: ReactNode }) {
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastCreatedEmployeeId, setLastCreatedEmployeeId] = useState<string | null>(null);
  const [lastCreatedJob, setLastCreatedJob] = useState<JobKey | null>(null);
  const [currentEmployee, setCurrentEmployee] = useState<Employee | null>(null);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const remote = await fetchEmployees();
        if (isMounted && remote.length > 0) {
          setEmployees(remote);
        }
      } catch (e) {
        if (!isMounted) return;
        setError('Erreur lors du chargement des employés');
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    load();

    return () => {
      isMounted = false;
    };
  }, []);

  const jobStats = useMemo<JobStat[]>(() => {
    const counts: Record<string, number> = {};

    for (const emp of employees) {
      counts[emp.job] = (counts[emp.job] ?? 0) + 1;
    }

    return Object.entries(counts).map(([key, count]) => {
      const option = JOB_OPTIONS.find((o) => o.key === key);
      return {
        key,
        label: option?.label ?? key,
        count,
      };
    });
  }, [employees]);

  const addEmployee = async (payload: Omit<Employee, 'id'>) => {
    setIsLoading(true);
    setError(null);
    try {
      const created = await createEmployee(payload);
      setEmployees((prev) => [...prev, created]);
      setLastCreatedEmployeeId(created.id);
      setLastCreatedJob(created.job);
      setCurrentEmployee(created);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError('Erreur lors de la création de l\'employé');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const value: EmployeesContextValue = {
    employees,
    jobStats,
    isLoading,
    error,
    lastCreatedEmployeeId,
    lastCreatedJob,
    addEmployee,
    currentEmployee,
  };

  return <EmployeesContext.Provider value={value}>{children}</EmployeesContext.Provider>;
}

export function useEmployees() {
  const ctx = useContext(EmployeesContext);
  if (!ctx) {
    throw new Error('useEmployees must be used within EmployeesProvider');
  }
  return ctx;
}

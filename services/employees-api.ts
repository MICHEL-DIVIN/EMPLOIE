import type { Employee } from '@/context/employees';

// Point d’entrée unique pour parler au backend concernant les employés.
// Pour l’instant, tout est simulé côté front. Plus tard, on branchera ici HTTP/fetch.

const BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? 'https://api.example.com';

export type CreateEmployeePayload = Omit<Employee, 'id'>;

export async function fetchEmployees(): Promise<Employee[]> {
  // TODO: remplacer par un appel réseau réel (fetch/axios)
  // const res = await fetch(`${BASE_URL}/employees`);
  // return res.json();
  return [];
}

export async function createEmployee(payload: CreateEmployeePayload): Promise<Employee> {
  // TODO: remplacer par un appel réseau réel (POST)
  // const res = await fetch(`${BASE_URL}/employees`, { method: 'POST', body: JSON.stringify(payload) });
  // return res.json();

  const id = String(Date.now()) + Math.random().toString(16).slice(2);
  return { ...payload, id };
}

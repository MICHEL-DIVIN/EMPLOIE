// Services relatifs au compte utilisateur courant.
// Pour l’instant, tout est mocké. Plus tard, on branchera ces fonctions sur ton backend.

export type UserProfile = {
  id: string;
  fullName: string;
  nationality: string;
  address: string;
  phone: string;
};

const BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? 'https://api.example.com';

export async function fetchCurrentUser(): Promise<UserProfile | null> {
  // TODO: remplacer par un GET réel: `${BASE_URL}/me`
  return {
    id: 'me',
    fullName: 'John Doe',
    nationality: 'Française',
    address: 'Paris',
    phone: '+33600000000',
  };
}

export type UpdateUserPayload = Partial<Omit<UserProfile, 'id'>>;

export async function updateCurrentUser(payload: UpdateUserPayload): Promise<UserProfile> {
  // TODO: PUT/PATCH `${BASE_URL}/me`
  return {
    id: 'me',
    fullName: payload.fullName ?? 'John Doe',
    nationality: payload.nationality ?? 'Française',
    address: payload.address ?? 'Paris',
    phone: payload.phone ?? '+33600000000',
  };
}

export async function deleteCurrentUser(): Promise<void> {
  // TODO: DELETE `${BASE_URL}/me`
  return;
}

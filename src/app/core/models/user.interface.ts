import { UserRole } from './enums';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  isetId: string;
  role: UserRole;
  createdAt?: Date;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken?: string;
  user: User;
}
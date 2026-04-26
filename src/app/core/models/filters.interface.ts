import { DocumentStatus } from './enums';

export interface DocumentFilters {
  isetId?: string;
  department?: string;
  type?: string;
  year?: number;
  status?: DocumentStatus;
  page?: number;
  limit?: number;
}
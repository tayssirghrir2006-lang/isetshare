import { DocumentStatus } from './enums';

export interface Document {
  id: string;
  title: string;
  description?: string;
  fileUrl: string;
  fileName: string;
  fileType: string; // 'pdf' | 'docx'
  isetId: string;
  department: string;
  type: string; // 'devoir' | 'rapport' | 'projet'
  year: number; // ex: 2025
  status: DocumentStatus;
  uploaderId: string;
  createdAt: Date;
  validatedBy?: string;
  validatedAt?: Date;
}
import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Document } from '../models/document.interface';
import { DocumentFilters } from '../models/filters.interface';
import { DocumentStatus } from '../models/enums';

@Injectable({ providedIn: 'root' })
export class DocumentService {
  // Données mockées pour tester
  private mockDocs: Document[] = [
    { id: '1', title: 'TD Algorithmique 2024', fileUrl: '#', fileName: 'td_algo.pdf', fileType: 'pdf', isetId: 'rades', department: 'Informatique', type: 'Devoir', year: 2024, status: DocumentStatus.VALIDATED, uploaderId: 'u1', createdAt: new Date() },
    { id: '2', title: 'Rapport PFE Cloud', fileUrl: '#', fileName: 'pfe_cloud.docx', fileType: 'docx', isetId: 'sousse', department: 'Génie Logiciel', type: 'Projet académique', year: 2025, status: DocumentStatus.PENDING, uploaderId: 'u2', createdAt: new Date() }
  ];

  getDocuments(filters: DocumentFilters): Observable<{ docs: Document[], total: number }> {
    let filtered = [...this.mockDocs];
    if (filters.isetId) filtered = filtered.filter(d => d.isetId === filters.isetId);
    if (filters.department) filtered = filtered.filter(d => d.department === filters.department);
    if (filters.type) filtered = filtered.filter(d => d.type === filters.type);
    if (filters.year) filtered = filtered.filter(d => d.year === filters.year);
    
    // Seuls les validés sont visibles pour les étudiants
    filtered = filtered.filter(d => d.status === DocumentStatus.VALIDATED);

    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const paginated = filtered.slice((page - 1) * limit, page * limit);
    return of({ docs: paginated, total: filtered.length }).pipe(delay(600));
  }

  uploadDocument(metadata: any, file: File): Observable<Document> {
    const newDoc: Document = {
      id: String(Date.now()),
      title: metadata.title,
      description: metadata.description || '',
      fileUrl: URL.createObjectURL(file),
      fileName: file.name,
      fileType: file.name.split('.').pop() || '',
      isetId: metadata.isetId,
      department: metadata.department,
      type: metadata.type,
      year: Number(metadata.year),
      status: DocumentStatus.PENDING, // Statut par défaut CDC
      uploaderId: 'mock-user',
      createdAt: new Date()
    };
    this.mockDocs.push(newDoc);
    return of(newDoc).pipe(delay(1000));
  }
}
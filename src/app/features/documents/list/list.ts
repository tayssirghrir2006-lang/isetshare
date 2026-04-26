import { Component, inject } from '@angular/core';
import { DocumentService } from '../../../core/services/document';
import { DocumentFilters } from '../../../core/models/filters.interface';
import { Document } from '../../../core/models/document.interface';
import { SearchFiltersComponent } from '../../../shared/components/search-filters/search-filters';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge';
import { NgFor, NgIf, AsyncPipe,UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-documents-list',
  standalone: true,
  imports: [SearchFiltersComponent, StatusBadgeComponent, NgFor, NgIf, UpperCasePipe],
  templateUrl: './list.html',
  styleUrl: './list.scss'
})
export class ListComponent {
  private docService = inject(DocumentService);
  documents: Document[] = [];
  total = 0;
  currentPage = 1;
  limit = 10;
  filters: DocumentFilters = {};
  Math=Math;

  ngOnInit() { this.loadDocs(); }

  loadDocs() {
    this.docService.getDocuments({ ...this.filters, page: this.currentPage, limit: this.limit })
      .subscribe(res => { this.documents = res.docs; this.total = res.total; });
  }

  onFilterChange(f: any) { this.filters = f; this.currentPage = 1; this.loadDocs(); }
  changePage(p: number) { if (p >= 1 && p <= Math.ceil(this.total / this.limit)) { this.currentPage = p; this.loadDocs(); } }
}
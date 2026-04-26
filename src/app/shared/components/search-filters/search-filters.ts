import { Component, inject, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ConfigService } from '../../../core/services/config';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-search-filters',
  standalone: true,
  imports: [ReactiveFormsModule, NgFor],
  templateUrl: './search-filters.html',
  styleUrl: './search-filters.scss'
})
export class SearchFiltersComponent {
  private fb = inject(FormBuilder);
  config = inject(ConfigService).getData();
  @Output() filterChange = new EventEmitter<any>();

  form = this.fb.group({
    isetId: [''], department: [''], type: [''], year: ['']
  });

  onSearch() {
    this.filterChange.emit({ ...this.form.value, year: this.form.value.year ? +this.form.value.year : undefined, page: 1 });
  }

  reset() {
    this.form.reset();
    this.filterChange.emit({ page: 1 });
  }
}
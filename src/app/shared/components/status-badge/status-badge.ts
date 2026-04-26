import { Component, Input } from '@angular/core';
import { DocumentStatus } from '../../../core/models/enums';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [NgClass],
  template: `<span [ngClass]="'badge ' + statusClass">{{ label }}</span>`
})
export class StatusBadgeComponent {
  @Input() status!: DocumentStatus;
  get label() { return this.status.replace('_', ' '); }
  get statusClass() {
    const map: Record<string, string> = {
      EN_ATTENTE: 'pending', VALIDE: 'validated', REFUSE: 'rejected', ARCHIVE: 'archived'
    };
    return map[this.status] || '';
  }
}
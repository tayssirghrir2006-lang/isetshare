import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-file-uploader',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="file-uploader" [class.dragover]="isDragging">
      <input type="file" #fileInput hidden accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" (change)="onNativeChange($event)">
      <div class="upload-area" (click)="fileInput.click()" (dragover)="onDragOver($event)" (dragleave)="onDragLeave()" (drop)="onDrop($event)">
        <p *ngIf="!selectedFile" class="placeholder">📁 Glissez-déposez un fichier ici<br><small>(PDF ou DOCX, max 5Mo)</small></p>
        <p *ngIf="selectedFile" class="selected">✅ {{ selectedFile.name }} <small>({{ formatSize(selectedFile.size) }})</small></p>
        <p *ngIf="errorMsg" class="error">⚠️ {{ errorMsg }}</p>
      </div>
    </div>
  `,
  styles: [`
    .file-uploader { border: 2px dashed #cbd5e1; border-radius: 8px; padding: 1rem; transition: all 0.2s; background: #f8fafc; }
    .dragover { border-color: #1a73e8; background: #eff6ff; }
    .upload-area { cursor: pointer; padding: 1.5rem; text-align: center; }
    .placeholder { color: #64748b; }
    .selected { color: #059669; font-weight: 500; }
    .error { color: #dc2626; margin-top: 0.5rem; font-size: 0.85rem; }
  `]
})
export class FileUploaderComponent {
  @Output() fileChange = new EventEmitter<File | null>(); // ✅ Émet un File, pas un Event
  selectedFile: File | null = null;
  errorMsg = '';
  isDragging = false;

  onNativeChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) this.validateAndEmit(input.files[0]);
  }

  onDragOver(event: DragEvent) { event.preventDefault(); this.isDragging = true; }
  onDragLeave() { this.isDragging = false; }
  onDrop(event: DragEvent) {
    event.preventDefault(); this.isDragging = false;
    if (event.dataTransfer?.files?.length) this.validateAndEmit(event.dataTransfer.files[0]);
  }

  private validateAndEmit(file: File) {
    this.errorMsg = '';
    const validMimes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    const maxSize = 5 * 1024 * 1024; // 5 Mo

    if (!validMimes.includes(file.type)) {
      this.errorMsg = 'Format invalide. Seuls PDF et DOCX sont acceptés.';
      return;
    }
    if (file.size > maxSize) {
      this.errorMsg = 'Fichier trop volumineux (max 5Mo).';
      return;
    }

    this.selectedFile = file;
    this.fileChange.emit(file); // ✅ Correspond exactement à onFileSelected(file: File)
  }

  formatSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }
}
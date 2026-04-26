import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DocumentService } from '../../../core/services/document';
import { ConfigService } from '../../../core/services/config';
import { FileUploaderComponent } from '../../../shared/components/file-uploader/file-uploader';
import { NgFor, NgIf } from '@angular/common';


@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [ReactiveFormsModule, FileUploaderComponent, NgFor, NgIf],
  templateUrl: './upload.html',
  styleUrl: './upload.scss'
})
export class UploadComponent {
  private fb = inject(FormBuilder);
  private docService = inject(DocumentService);
  private router = inject(Router);
  config = inject(ConfigService).getData();
  form: FormGroup;
  selectedFile: File | null = null;
  isSubmitting = false;
  success = false;

  constructor() {
    this.form = this.fb.group({
      title: ['', Validators.required],
      isetId: ['', Validators.required],
      department: ['', Validators.required],
      type: ['', Validators.required],
      year: ['', [Validators.required, Validators.pattern('^[0-9]{4}$')]],
      description: ['']
    });
  }

  onFileSelected(file: File | null) { this.selectedFile = file; }

  onSubmit() {
    if (this.form.invalid || !this.selectedFile) { this.form.markAllAsTouched(); return; }
    this.isSubmitting = true;
    this.docService.uploadDocument(this.form.value, this.selectedFile).subscribe(() => {
      this.success = true;
      this.isSubmitting = false;
      setTimeout(() => this.router.navigate(['/documents/list']), 1500);
    });
  }
}

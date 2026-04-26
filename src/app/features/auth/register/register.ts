import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, NgIf, NgFor],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  form: FormGroup;
  isLoading = false;
  error = '';
  success = '';
  
  isets = ['Rades', 'Kélibia', 'Zaghouan', 'Nabeul', 'Sfax', 'Sousse', 'Béja', 'Mahdia', 'Bizerte', 'Tunis', 'Kairouan', 'Gafsa', 'Tozeur'];

  constructor() {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      isetId: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    if (this.form.value.password !== this.form.value.confirmPassword) {
      this.error = 'Les mots de passe ne correspondent pas.';
      return;
    }

    this.isLoading = true;
    this.error = '';
    this.success = '';

    this.auth.register(this.form.value).subscribe({
      next: (response) => {
        // ✅ Succès : on affiche un message et on redirige vers login
        this.success = response.message;
        
        // Petit délai pour que l'utilisateur voie le message (optionnel)
        setTimeout(() => {
          this.router.navigate(['/auth/login'], { 
            queryParams: { 
              registered: 'true',
              email: this.form.value.email // Pour pré-remplir le champ email au login
            } 
          });
        }, 1000);
      },
      error: (err) => {
        this.error = err.message || 'Une erreur est survenue lors de l\'inscription.';
        this.isLoading = false;
      }
    });
  }
}
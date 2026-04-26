import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, NgIf],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class LoginComponent implements OnInit {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  form: FormGroup;
  isLoading = false;
  error = '';
  success = '';

  constructor() {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit(): void {
    // ✅ Afficher un message si l'utilisateur vient de s'inscrire
    const registered = this.route.snapshot.queryParams['registered'];
    const email = this.route.snapshot.queryParams['email'];
    
    if (registered === 'true') {
      this.success = '🎉 Inscription réussie ! Connectez-vous pour accéder à votre compte.';
      if (email) {
        this.form.patchValue({ email }); // Pré-remplir l'email
      }
      // Nettoyer les queryParams après lecture (optionnel)
      this.router.navigate([], { 
        relativeTo: this.route, 
        queryParams: null, 
        replaceUrl: true 
      });
    }

    // ⚠️ Optionnel : si l'utilisateur est déjà connecté, le rediriger
    // if (this.auth.isAuthenticated()) {
    //   this.router.navigate(['/dashboard']);
    // }
  }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.error = '';

    this.auth.login(this.form.value.email, this.form.value.password).subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.error = err.message || 'Email ou mot de passe incorrect.';
        this.isLoading = false;
      }
    });
  }
}
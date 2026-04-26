import { Routes } from '@angular/router';
import { adminGuard } from '../../core/guards/admin-guard';

export const ADMIN_ROUTES: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard), canActivate: [adminGuard] },
  { path: 'validation', loadComponent: () => import('./validation/validation').then(m => m.Validation), canActivate: [adminGuard] }
];
import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth-guard'

export const DOCUMENTS_ROUTES: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'list', loadComponent: () => import('./list/list').then(m => m.ListComponent) },
  { path: 'upload', loadComponent: () => import('./upload/upload').then(m => m.UploadComponent), canActivate: [authGuard] }
];
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth';
import { AsyncPipe, NgIf,NgFor } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, AsyncPipe, NgIf,NgFor],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent {
  authService = inject(AuthService);
  
  features = [
    { title: 'Déposez vos documents', desc: 'Partagez devoirs, rapports et projets en quelques clics' },
    { title: 'Recherchez facilement', desc: 'Filtrez par ISET, département, type et année' },
    { title: 'Validation garantie', desc: 'Tous les documents sont validés par un administrateur' },
    { title: 'Accès illimité', desc: 'Téléchargez gratuitement les ressources validées' }
  ];

  steps = [
    { num: 1, title: 'Inscrivez-vous', desc: 'Créez votre compte en choisissant votre ISET' },
    { num: 2, title: 'Déposez ou Consultez', desc: 'Partagez vos documents ou explorez la bibliothèque' },
    { num: 3, title: 'Téléchargez', desc: 'Accédez aux ressources validées instantanément' }
  ];

  isets = ['Rades', 'Kélibia', 'Zaghouan', 'Nabeul', 'Sfax', 'Sousse', 'Béja', 'Mahdia', 'Bizerte', 'Tunis', 'Kairouan', 'Gafsa', 'Tozeur'];
}
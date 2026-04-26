import { Injectable } from '@angular/core';

export interface ConfigData {
  isets: string[];
  departments: string[];
  types: string[];
}

@Injectable({ providedIn: 'root' })
export class ConfigService {
  getData(): ConfigData {
    return {
      isets: ['Rades', 'Kélibia', 'Zaghouan', 'Nabeul', 'Sfax', 'Sousse', 'Béja', 'Mahdia', 'Bizerte', 'Tunis', 'Kairouan', 'Gafsa', 'Tozeur'],
      departments: ['Informatique', 'Génie Logiciel', 'Gestion', 'Comptabilité', 'Mécanique', 'Électrique', 'Électronique', 'Télécoms', 'Génie Civil'],
      types: ['Devoir', 'Rapport de stage', 'Projet académique', 'Cours', 'Examen corrigé']
    };
  }
}
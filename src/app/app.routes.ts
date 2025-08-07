import { Routes } from '@angular/router';
import { FormulaireInscriptionComponent } from './formulaire-inscription/formulaire-inscription.component';

export const routes: Routes = [
  { path: '', component: FormulaireInscriptionComponent },
  { path: 'inscription', component: FormulaireInscriptionComponent }
];

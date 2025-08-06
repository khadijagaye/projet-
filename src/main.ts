import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { routes } from './app/formulaire-inscription/routes';
import { FormulaireInscriptionComponent } from './app/formulaire-inscription/formulaire-inscription.component';

bootstrapApplication(FormulaireInscriptionComponent, {
  providers: [provideRouter(routes)]
})
  .catch(err => console.error(err));

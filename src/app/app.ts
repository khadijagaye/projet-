import { Component, signal } from '@angular/core';
import { FormulaireInscriptionComponent } from './formulaire-inscription/formulaire-inscription.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormulaireInscriptionComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('mon-formulaire');
}

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulaire-inscription',
  standalone:true,
  imports:[FormsModule],
  templateUrl: './formulaire-inscription.html',
  styleUrls: ['./formulaire-inscription.scss']
})
export class FormulaireInscriptionComponent {
  onSubmit(form:any) {
    console.log(form.value);
  }

}

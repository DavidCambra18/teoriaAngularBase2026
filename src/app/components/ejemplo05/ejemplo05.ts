import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ejemplo05',
  imports: [FormsModule],
  templateUrl: './ejemplo05.html',
  styleUrl: './ejemplo05.css',
})
export class Ejemplo05 {
  numero = 0

  /* constructor() {
    setInterval(()=> this.numero++,2000)
  } */
}

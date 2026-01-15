import { Component } from '@angular/core';

@Component({
  selector: 'app-ejemplo02',
  imports: [],
  templateUrl: './ejemplo02.html',
  styleUrl: './ejemplo02.css',
})
export class Ejemplo02 {
  // Atributo
  count = 1
  // metodos
  incrementar() {
    this.count++
  }
}

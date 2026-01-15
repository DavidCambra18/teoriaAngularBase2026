import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ejemplo04',
  imports: [CommonModule],
  templateUrl: './ejemplo04.html',
  styleUrl: './ejemplo04.css',
})
export class Ejemplo04 {
  numero = 0
  incrementar() {
    this.numero++
  }
  decrementar() {
    this.numero--
  }
  isOdd() {
    return this.numero % 2 != 0
  }
}

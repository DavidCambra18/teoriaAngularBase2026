import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ejemplo04b',
  imports: [CommonModule],
  templateUrl: './ejemplo04b.html',
  styleUrl: './ejemplo04b.css',
})
export class Ejemplo04b {
  numero = 0
  incrementar() {
    this.numero++
  }
  decrementar() {
    this.numero--
  }
  isEven() {
    return this.numero % 2 === 0 
  }
}
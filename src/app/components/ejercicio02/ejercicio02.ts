import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButton } from "@angular/material/button";

@Component({
  selector: 'app-ejercicio02',
  imports: [FormsModule, MatButton],
  templateUrl: './ejercicio02.html',
  styleUrl: './ejercicio02.css',
})
export class Ejercicio02 {
  imc = 0
  altura = 0
  peso = 0
  calcularIMC() {
    return this.imc = this.peso / (this.altura * this.altura)
  }
}

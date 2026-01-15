import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ejemplo03',
  imports: [CommonModule],
  templateUrl: './ejemplo03.html',
  styleUrl: './ejemplo03.css',
})
export class Ejemplo03 {
  profes = ['Antonio', 'Pepe', 'Isabel', 'Angel']
}

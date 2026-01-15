import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ejemplo03b',
  imports: [CommonModule],
  templateUrl: './ejemplo03b.html',
  styleUrl: './ejemplo03b.css',
})
export class Ejemplo03b {
  profes = ['Antonio', 'Pepe', 'Isabel', 'Angel']

  productos = [
    { nombre: 'Camisa', precio: 20 },
    { nombre: 'Pantalón', precio: 25 },
    { nombre: 'Zapatos', precio: 50 },
    { nombre: 'Cinturón', precio: 15 }
  ]

  usuario = {
    nombre: 'Juan',
    apellidos: 'Pérez García',
    edad: 30
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculadora',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './calculadora.component.html',
  styleUrl: './calculadora.component.css'
})
export class CalculadoraComponent {
  num1: number = 0;
  num2: number = 0;
  resultado: number | null = null;
  operacion: string = '';

  sumar(): void {
    this.resultado = this.num1 + this.num2;
    this.operacion = 'suma';
  }

  restar(): void {
    this.resultado = this.num1 - this.num2;
    this.operacion = 'resta';
  }

  multiplicar(): void {
    this.resultado = this.num1 * this.num2;
    this.operacion = 'multiplicación';
  }

  dividir(): void {
    if (this.num2 !== 0) {
      this.resultado = this.num1 / this.num2;
      this.operacion = 'división';
    } else {
      alert('No se puede dividir entre cero');
      this.resultado = null;
    }
  }

  limpiar(): void {
    this.num1 = 0;
    this.num2 = 0;
    this.resultado = null;
    this.operacion = '';
  }
}

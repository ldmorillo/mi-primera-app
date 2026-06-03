import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent, IonCard, IonCardContent, IonItem, IonInput, IonButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-traductor',
  templateUrl: './traductor.page.html',
  styleUrls: ['./traductor.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent, IonCard, IonCardContent, IonItem, IonInput, IonButton]
})
export class TraductorPage {
  numero: number | null = null;
  resultadoLetras: string = '';

  convertir() {
    if (this.numero === null || this.numero < 1 || this.numero > 1000) {
      this.resultadoLetras = 'Por favor, ingresa un número válido entre 1 y 1000.';
      return;
    }
    this.resultadoLetras = this.numeroALetras(this.numero);
  }

  private numeroALetras(num: number): string {
    if (num === 1000) return 'MIL';
    if (num === 0) return 'CERO';

    const unidades = ['', 'UNO', 'DOS', 'TRES', 'CUATRO', 'CINCO', 'SEIS', 'SIETE', 'OCHO', 'NUEVE'];
    const especiales = ['DIEZ', 'ONCE', 'DOCE', 'TRECE', 'CATORCE', 'QUINCE', 'DIECISEIS', 'DIECISIETE', 'DIECIOCHO', 'DIECINUEVE'];
    const decenas = ['', '', 'VEINTE', 'TREINTA', 'CUARENTA', 'CINCUENTA', 'SESENTA', 'SETENTA', 'OCHENTA', 'NOVENTA'];
    const centenas = ['', 'CIENTO', 'DOSCIENTOS', 'TRESCIENTOS', 'CUATROCIENTOS', 'QUINIENTOS', 'SEISCIENTOS', 'SETECIENTOS', 'OCHOCIENTOS', 'NOVECIENTOS'];

    let letras = '';

    if (num >= 100) {
      if (num === 100) return 'CIEN';
      letras += centenas[Math.floor(num / 100)] + ' ';
      num %= 100;
    }

    if (num >= 10 && num <= 19) {
      letras += especiales[num - 10];
    } else if (num >= 20 && num <= 29) {
      if (num === 20) letras += 'VEINTE';
      else letras += 'VEINTI' + unidades[num % 10];
    } else if (num >= 30) {
      letras += decenas[Math.floor(num / 10)];
      if (num % 10 > 0) {
        letras += ' Y ' + unidades[num % 10];
      }
    } else if (num > 0) {
      letras += unidades[num];
    }

    return letras.trim();
  }
}


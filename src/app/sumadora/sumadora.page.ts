import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Módulo clave para los inputs
import { 
  IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, 
  IonContent, IonCard, IonCardContent, IonItem, IonInput, IonButton 
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-sumadora',
  templateUrl: './sumadora.page.html',
  styleUrls: ['./sumadora.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule, // Permite usar [(ngModel)]
    IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, 
    IonContent, IonCard, IonCardContent, IonItem, IonInput, IonButton
  ]
})
export class SumadoraPage {
  numero1: number | null = null;
  numero2: number | null = null;
  resultado: number | null = null;

  constructor() {}

  sumar() {
    if (this.numero1 !== null && this.numero2 !== null) {
      this.resultado = Number(this.numero1) + Number(this.numero2);
    } else {
      this.resultado = null;
    }
  }
}

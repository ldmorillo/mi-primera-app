import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent, IonCard, IonCardContent, IonItem, IonInput, IonButton, IonList, IonLabel } from '@ionic/angular/standalone';

@Component({
  selector: 'app-tabla',
  templateUrl: './tabla.page.html',
  styleUrls: ['./tabla.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonHeader, IonToolbar, IonButtons, IonMenuButton, IonTitle, IonContent, IonCard, IonCardContent, IonItem, IonInput, IonButton, IonList, IonLabel]
})
export class TablaPage {
  numeroTabla: number | null = null;
  filasTabla: string[] = [];

  generarTabla() {
    this.filasTabla = [];
    if (this.numeroTabla !== null) {
      for (let i = 1; i <= 13; i++) {
        this.filasTabla.push(`${this.numeroTabla} x ${i} = ${this.numeroTabla * i}`);
      }
    }
  }
}

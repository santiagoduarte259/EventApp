import { ChangeDetectionStrategy } from '@angular/core';
import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonButton, IonItem, IonInput, IonList, IonLabel } from '@ionic/angular';
import { ApiService } from '../../services/api.service';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-consulta',
  imports: [DatePipe, FormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonButton, IonItem, IonInput, IonList, IonLabel],
  template: `
  <ion-header><ion-toolbar color="primary">
    <ion-buttons slot="start"><ion-back-button defaultHref="/home"></ion-back-button></ion-buttons>
    <ion-title>Mis inscripciones</ion-title>
  </ion-toolbar></ion-header>
  <ion-content class="ion-padding">
    <ion-item><ion-input label="Documento" [(ngModel)]="documento"></ion-input></ion-item>
    <ion-button expand="block" (click)="consultar()">Consultar</ion-button>
    @if (mensaje) { <p>{{ mensaje }}</p> }
    <ion-list>
      @for (i of lista; track $index) {
        <ion-item><ion-label>
          <h2>{{ i.evento ?? i.nombreEvento ?? i.nombre }}</h2>
          <p>Fecha del evento: {{ (i.fechaEvento ?? i.fecha) | date:'dd/MM/yyyy' }}</p>
          <p>Lugar: {{ i.lugar }}</p>
          <p>Inscripto el: {{ i.fechaInscripcion | date:'dd/MM/yyyy' }}</p>
          <p>Estado: {{ i.estado ?? i.estadoInscripcion }}</p>
        </ion-label></ion-item>
      }
    </ion-list>
  </ion-content>`,
})
export class ConsultaPage {
  private api = inject(ApiService);
  documento = '';
  lista: any[] = [];
  mensaje = '';

  consultar() {
    this.lista = [];
    const doc = this.documento.trim();
    if (!doc) { this.mensaje = 'Ingresá un documento.'; return; }
    this.mensaje = 'Consultando...';
    this.api.inscripciones(doc).subscribe({
      next: r => { this.lista = r; this.mensaje = r.length ? '' : 'No hay inscripciones.'; },
      error: err => this.mensaje = err.status === 404 ? 'No hay inscripciones.' : err.error?.message ?? 'No se pudo consultar.',
    });
  }
}


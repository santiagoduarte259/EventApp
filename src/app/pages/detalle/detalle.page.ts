import { ChangeDetectionStrategy } from '@angular/core';
import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonButton } from '@ionic/angular';
import { ApiService } from '../../services/api.service';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-detalle',
  imports: [DatePipe, RouterLink, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonButton],
  template: `
  <ion-header><ion-toolbar color="primary">
    <ion-buttons slot="start"><ion-back-button defaultHref="/home"></ion-back-button></ion-buttons>
    <ion-title>Detalle</ion-title>
  </ion-toolbar></ion-header>
  <ion-content class="ion-padding">
    @if (error) { <p>{{ error }}</p> }
    @if (e) {
      @if (e.imagenUrl) { <img [src]="e.imagenUrl" [alt]="e.nombre"> }
      <h2>{{ e.nombre }}</h2>
      <p>{{ e.descripcion }}</p>
      <p>Fecha: {{ e.fecha | date:'dd/MM/yyyy HH:mm' }}</p>
      <p>Lugar: {{ e.lugar }}</p>
      <p>Categoría: {{ e.categoria }}</p>
      <p>Capacidad: {{ e.capacidad }}</p>
      <p>Inscriptos: {{ e.inscriptos }}</p>
      <p>Estado: {{ e.estado }}</p>
      @if (e.estado === 'Disponible' && e.inscriptos < e.capacidad) {
        <ion-button expand="block" [routerLink]="['/inscripcion', e.eventoId]">Inscribirme</ion-button>
      } @else { <p>No se admiten inscripciones.</p> }
    }
  </ion-content>`,
})
export class DetallePage {
  private api = inject(ApiService);
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);
  e: any;
  error = '';

  ionViewWillEnter() {
    this.error = '';
    this.api.evento(this.route.snapshot.paramMap.get('id')!).subscribe({
      next: e => { this.e = e; this.cdr.markForCheck(); },
      error: err => {
        this.error = err.error?.message ?? 'No se pudo cargar el evento.';
        this.cdr.markForCheck();
      },
    });
  }
}

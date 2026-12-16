import { ChangeDetectionStrategy } from '@angular/core';
import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonSearchbar, IonSelect, IonSelectOption, IonItem, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonButtons, IonSpinner } from '@ionic/angular';
import { ApiService } from '../services/api.service';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-home',
  imports: [DatePipe, FormsModule, RouterLink, IonHeader, IonToolbar, IonTitle, IonContent, IonSearchbar, IonSelect, IonSelectOption, IonItem, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonButtons, IonSpinner],
  template: `
  <ion-header><ion-toolbar color="primary">
    <ion-title>EventApp</ion-title>
    <ion-buttons slot="end"><ion-button routerLink="/consulta">Mis inscripciones</ion-button></ion-buttons>
  </ion-toolbar></ion-header>
  <ion-content>
    <ion-searchbar placeholder="Buscar evento" [debounce]="400" [(ngModel)]="buscar" (ionInput)="buscar = $event.detail.value ?? ''; cargar()"></ion-searchbar>
    <ion-item>
      <ion-select label="Categoría" [(ngModel)]="categoriaId" (ionChange)="cargar()">
        <ion-select-option value="">Todas</ion-select-option>
        @for (c of categorias; track $index) {
          <ion-select-option [value]="c.categoriaId ?? c.id">{{ c.nombre }}</ion-select-option>
        }
      </ion-select>
    </ion-item>
    @if (cargando) { <ion-spinner></ion-spinner> }
    @if (error) { <p class="ion-padding">{{ error }}</p> }
    @if (!cargando && !error && !eventos.length) { <p class="ion-padding">No hay eventos.</p> }
    @for (e of eventos; track e.eventoId) {
      <ion-card button [routerLink]="['/detalle', e.eventoId]">
        @if (e.imagenUrl) { <img [src]="e.imagenUrl" [alt]="e.nombre"> }
        <ion-card-header><ion-card-title>{{ e.nombre }}</ion-card-title></ion-card-header>
        <ion-card-content>
          {{ e.fecha | date:'dd/MM/yyyy HH:mm' }} · {{ e.lugar }}<br>
          {{ e.categoria }} · {{ e.estado }} · Inscriptos: {{ e.inscriptos }}
        </ion-card-content>
      </ion-card>
    }
  </ion-content>`,
})
export class HomePage {
  private api = inject(ApiService);
  eventos: any[] = [];
  categorias: any[] = [];
  buscar = '';
  categoriaId = '';
  cargando = false;
  error = '';
  private pedido?: { unsubscribe(): void };

  ionViewWillEnter() {
    this.api.categorias().subscribe({
      next: c => this.categorias = c,
      error: () => this.error = 'No se pudieron cargar las categorías.',
    });
    this.cargar();
  }
  cargar() {
    this.pedido?.unsubscribe();
    this.cargando = true;
    this.error = '';
    this.pedido = this.api.eventos(this.buscar, this.categoriaId).subscribe({
      next: e => { this.eventos = e; this.cargando = false; },
      error: () => { this.eventos = []; this.error = 'No se pudieron cargar los eventos.'; this.cargando = false; },
    });
  }
}

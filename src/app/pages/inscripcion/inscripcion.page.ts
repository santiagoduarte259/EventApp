import { ChangeDetectionStrategy } from '@angular/core';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonButton, IonItem, IonInput, AlertController } from '@ionic/angular';
import { ApiService } from '../../services/api.service';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-inscripcion',
  imports: [ReactiveFormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonButton, IonItem, IonInput],
  template: `
  <ion-header><ion-toolbar color="primary">
    <ion-buttons slot="start"><ion-back-button defaultHref="/home"></ion-back-button></ion-buttons>
    <ion-title>Inscripción</ion-title>
  </ion-toolbar></ion-header>
  <ion-content class="ion-padding">
    <form [formGroup]="form" (ngSubmit)="enviar()">
      @for (c of campos; track c.id) {
        <ion-item>
          <ion-input [formControlName]="c.id" [label]="c.label" labelPlacement="stacked" [type]="c.type"></ion-input>
        </ion-item>
        @if (form.get(c.id)?.touched && form.get(c.id)?.invalid) {
          <p>{{ c.label }}: completá un valor válido.</p>
        }
      }
      <ion-button type="submit" expand="block" [disabled]="enviando">Confirmar</ion-button>
    </form>
  </ion-content>`,
})
export class InscripcionPage {
  private api = inject(ApiService);
  private route = inject(ActivatedRoute);
  private alerta = inject(AlertController);
  private texto = [Validators.required, Validators.pattern(/.*\S.*/)];
  enviando = false;
  form = inject(FormBuilder).nonNullable.group({
    nombreCompleto: ['', this.texto],
    documento: ['', this.texto],
    email: ['', [Validators.required, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)]],
    telefono: ['', this.texto],
  });
  campos = [
    { id: 'nombreCompleto', label: 'Nombre completo', type: 'text' as const },
    { id: 'documento', label: 'Documento', type: 'text' as const },
    { id: 'email', label: 'Correo', type: 'email' as const },
    { id: 'telefono', label: 'Teléfono', type: 'tel' as const },
  ];

  enviar() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.enviando = true;
    const eventoId = Number(this.route.snapshot.paramMap.get('id'));
    this.api.inscribir({ eventoId, ...this.form.getRawValue() }).subscribe({
      next: r => { this.enviando = false; this.form.reset(); this.avisar('Listo', r.message ?? 'Inscripción realizada.'); },
      error: err => { this.enviando = false; this.avisar('No se pudo inscribir', err.error?.message ?? 'Error de conexión o del servidor.'); },
    });
  }
  async avisar(header: string, message: string) {
    (await this.alerta.create({ header, message, buttons: ['OK'] })).present();
  }
}

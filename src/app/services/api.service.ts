import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private url = 'https://test.elforo.com.py/api';
  private data = map((r: any) => r.data ?? r);

  categorias() {
    return this.http.get<any>(`${this.url}/categorias`).pipe(this.data);
  }
  eventos(buscar = '', categoriaId = '') {
    let params = new HttpParams();
    if (buscar) params = params.set('buscar', buscar);
    if (categoriaId) params = params.set('categoriaId', categoriaId);
    return this.http.get<any>(`${this.url}/eventos`, { params }).pipe(this.data);
  }
  evento(id: string) {
    return this.http.get<any>(`${this.url}/eventos/${id}`).pipe(this.data);
  }
  inscribir(body: any) {
    return this.http.post<any>(`${this.url}/inscripciones`, body);
  }
  inscripciones(doc: string) {
    return this.http.get<any>(`${this.url}/inscripciones/${encodeURIComponent(doc)}`).pipe(this.data);
  }
}

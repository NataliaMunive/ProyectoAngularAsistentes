import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Asistente } from '../data/models/asistente.model';

@Injectable({
  providedIn: 'root'
})
export class AsistenteService {
  private urlEndpoint : string = 'http://localhost:8080/api/asistentes';
  private urlEndpointEvento : string = 'http://localhost:8080/api/eventos';

  private asistentes: Asistente[] = [
    {
      id: 1,
      nombres: 'Juan',
      apellidoPaterno: 'Pérez',
      apellidoMaterno: 'García',
      email: 'juan@example.com',
      fechaRegistro: '2025-12-17',
      eventoId: 1
    }
  ];

  private asistentesSubject = new BehaviorSubject<Asistente[]>(this.asistentes);
  public asistentes$ = this.asistentesSubject.asObservable();
  private nextId = 2;

  constructor() {}

  getAsistentes(): Observable<Asistente[]> {
    return this.asistentes$;
  }

  getAsistentesByEvento(eventoId: number): Observable<Asistente[]> {
    const filtrados = this.asistentes.filter(a => a.eventoId === eventoId);
    return new BehaviorSubject(filtrados).asObservable();
  }

  getAsistenteById(id: number): Asistente | undefined {
    return this.asistentes.find(a => a.id === id);
  }

  crearAsistente(asistente: Omit<Asistente, 'id'>): Asistente {
    const nuevoAsistente: Asistente = {
      ...asistente,
      id: this.nextId++
    };
    this.asistentes.push(nuevoAsistente);
    this.asistentesSubject.next([...this.asistentes]);
    return nuevoAsistente;
  }

  actualizarAsistente(id: number, asistente: Partial<Asistente>): boolean {
    const index = this.asistentes.findIndex(a => a.id === id);
    if (index !== -1) {
      this.asistentes[index] = { ...this.asistentes[index], ...asistente };
      this.asistentesSubject.next([...this.asistentes]);
      return true;
    }
    return false;
  }

  eliminarAsistente(id: number): boolean {
    const index = this.asistentes.findIndex(a => a.id === id);
    if (index !== -1) {
      this.asistentes.splice(index, 1);
      this.asistentesSubject.next([...this.asistentes]);
      return true;
    }
    return false;
  }
}

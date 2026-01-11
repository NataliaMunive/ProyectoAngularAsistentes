import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Asistente } from '../data/models/asistente.model';

@Injectable({
  providedIn: 'root'
})
export class AsistenteService {
  private readonly STORAGE_KEY = 'asistentes';
  private readonly ID_KEY = 'asistentes_nextId';

  private asistentes: Asistente[] = [];
  private asistentesSubject = new BehaviorSubject<Asistente[]>(this.asistentes);
  public asistentes$ = this.asistentesSubject.asObservable();
  private nextId = 1;

  constructor() {
    this.cargarDesdeLocalStorage();
  }

  private cargarDesdeLocalStorage(): void {
    const asistentesGuardados = localStorage.getItem(this.STORAGE_KEY);
    const nextIdGuardado = localStorage.getItem(this.ID_KEY);

    if (asistentesGuardados) {
      this.asistentes = JSON.parse(asistentesGuardados);
      this.asistentesSubject.next([...this.asistentes]);
    } else {
      // Datos iniciales si no hay nada guardado
      this.asistentes = [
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
      this.guardarEnLocalStorage();
    }

    if (nextIdGuardado) {
      this.nextId = parseInt(nextIdGuardado, 10);
    } else {
      this.nextId = this.asistentes.length > 0
        ? Math.max(...this.asistentes.map(a => a.id)) + 1
        : 1;
    }
  }

  private guardarEnLocalStorage(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.asistentes));
    localStorage.setItem(this.ID_KEY, this.nextId.toString());
  }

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
    this.guardarEnLocalStorage();
    this.asistentesSubject.next([...this.asistentes]);
    return nuevoAsistente;
  }

  actualizarAsistente(id: number, asistente: Partial<Asistente>): boolean {
    const index = this.asistentes.findIndex(a => a.id === id);
    if (index !== -1) {
      this.asistentes[index] = { ...this.asistentes[index], ...asistente };
      this.guardarEnLocalStorage();
      this.asistentesSubject.next([...this.asistentes]);
      return true;
    }
    return false;
  }

  eliminarAsistente(id: number): boolean {
    const index = this.asistentes.findIndex(a => a.id === id);
    if (index !== -1) {
      this.asistentes.splice(index, 1);
      this.guardarEnLocalStorage();
      this.asistentesSubject.next([...this.asistentes]);
      return true;
    }
    return false;
  }
}

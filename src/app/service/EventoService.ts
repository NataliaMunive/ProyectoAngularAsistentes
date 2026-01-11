import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Evento } from '../data/models/evento.model';

@Injectable({
  providedIn: 'root'
})
export class EventoService {
  private readonly STORAGE_KEY = 'eventos';
  private readonly ID_KEY = 'eventos_nextId';

  private eventos: Evento[] = [];
  private eventosSubject = new BehaviorSubject<Evento[]>(this.eventos);
  public eventos$ = this.eventosSubject.asObservable();
  private nextId = 1;

  constructor() {
    this.cargarDesdeLocalStorage();
  }

  private cargarDesdeLocalStorage(): void {
    const eventosGuardados = localStorage.getItem(this.STORAGE_KEY);
    const nextIdGuardado = localStorage.getItem(this.ID_KEY);

    if (eventosGuardados) {
      this.eventos = JSON.parse(eventosGuardados);
      this.eventosSubject.next([...this.eventos]);
    } else {
      // Datos iniciales si no hay nada guardado
      this.eventos = [
        {
          id: 1,
          nombre: 'Conferencia Angular',
          descripcion: 'Conferencia sobre Angular 20',
          fecha: '2025-12-20',
          ubicacion: 'Auditorio Principal',
          capacidad: 100
        }
      ];
      this.guardarEnLocalStorage();
    }

    if (nextIdGuardado) {
      this.nextId = parseInt(nextIdGuardado, 10);
    } else {
      this.nextId = this.eventos.length > 0
        ? Math.max(...this.eventos.map(e => e.id)) + 1
        : 1;
    }
  }

  private guardarEnLocalStorage(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.eventos));
    localStorage.setItem(this.ID_KEY, this.nextId.toString());
  }

  getEventos(): Observable<Evento[]> {
    return this.eventos$;
  }

  getEventoById(id: number): Evento | undefined {
    return this.eventos.find(e => e.id === id);
  }

  crearEvento(evento: Omit<Evento, 'id'>): Evento {
    const nuevoEvento: Evento = {
      ...evento,
      id: this.nextId++
    };
    this.eventos.push(nuevoEvento);
    this.guardarEnLocalStorage();
    this.eventosSubject.next([...this.eventos]);
    return nuevoEvento;
  }

  actualizarEvento(id: number, evento: Partial<Evento>): boolean {
    const index = this.eventos.findIndex(e => e.id === id);
    if (index !== -1) {
      this.eventos[index] = { ...this.eventos[index], ...evento };
      this.guardarEnLocalStorage();
      this.eventosSubject.next([...this.eventos]);
      return true;
    }
    return false;
  }

  eliminarEvento(id: number): boolean {
    const index = this.eventos.findIndex(e => e.id === id);
    if (index !== -1) {
      this.eventos.splice(index, 1);
      this.guardarEnLocalStorage();
      this.eventosSubject.next([...this.eventos]);
      return true;
    }
    return false;
  }
}

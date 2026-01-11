import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Evento } from '../data/models/evento.model';

@Injectable({
  providedIn: 'root'
})
export class EventoService {
  private eventos: Evento[] = [
    {
      id: 1,
      nombre: 'Conferencia Angular',
      descripcion: 'Conferencia sobre Angular 20',
      fecha: '2025-12-20',
      ubicacion: 'Auditorio Principal',
      capacidad: 100
    }
  ];

  private eventosSubject = new BehaviorSubject<Evento[]>(this.eventos);
  public eventos$ = this.eventosSubject.asObservable();
  private nextId = 2;

  constructor() {}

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
    this.eventosSubject.next([...this.eventos]);
    return nuevoEvento;
  }

  actualizarEvento(id: number, evento: Partial<Evento>): boolean {
    const index = this.eventos.findIndex(e => e.id === id);
    if (index !== -1) {
      this.eventos[index] = { ...this.eventos[index], ...evento };
      this.eventosSubject.next([...this.eventos]);
      return true;
    }
    return false;
  }

  eliminarEvento(id: number): boolean {
    const index = this.eventos.findIndex(e => e.id === id);
    if (index !== -1) {
      this.eventos.splice(index, 1);
      this.eventosSubject.next([...this.eventos]);
      return true;
    }
    return false;
  }
}

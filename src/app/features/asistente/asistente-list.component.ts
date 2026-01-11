import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AsistenteService } from '../../service/AsistenteService';
import { EventoService } from '../../service/EventoService';
import { Asistente } from '../../data/models/asistente.model';
import { Evento } from '../../data/models/evento.model';

@Component({
  selector: 'app-asistente-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './asistente-list.component.html',
  styleUrl: './asistente-list.component.css'
})
export class AsistenteListComponent implements OnInit {
  asistentes: Asistente[] = [];
  evento: Evento | undefined;
  eventoId: number | null = null;

  constructor(
    private asistenteService: AsistenteService,
    private eventoService: EventoService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.eventoId = params['id'];
        this.evento = this.eventoService.getEventoById(params['id']);
        this.cargarAsistentes();
      } else {
        this.cargarTodosAsistentes();
      }
    });
  }

  private cargarAsistentes(): void {
    this.asistenteService.getAsistentesByEvento(this.eventoId!).subscribe(
      (asistentes: Asistente[]) => {
        this.asistentes = asistentes;
      }
    );
  }

  private cargarTodosAsistentes(): void {
    this.asistenteService.getAsistentes().subscribe(
      (asistentes: Asistente[]) => {
        this.asistentes = asistentes;
      }
    );
  }

  eliminarAsistente(id: number): void {
    if (confirm('¿Estás seguro de que deseas eliminar este asistente?')) {
      this.asistenteService.eliminarAsistente(id);
      this.cargarAsistentes();
    }
  }
}

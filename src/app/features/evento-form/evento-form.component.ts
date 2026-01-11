import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EventoService } from '../../service/EventoService';
import { Evento } from '../../data/models/evento.model';

@Component({
  selector: 'app-evento-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './evento-form.component.html',
  styleUrl: './evento-form.component.css'
})
export class EventoFormComponent implements OnInit {
  form!: FormGroup;
  isEditing = false;
  eventId: number | null = null;

  constructor(
    private formBuilder: FormBuilder,
    private eventoService: EventoService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.eventId = params['id'];
        this.isEditing = true;
        this.loadEvento(params['id']);
      }
    });
  }

  private initForm(): void {
    this.form = this.formBuilder.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      descripcion: ['', [Validators.required, Validators.minLength(10)]],
      fecha: ['', Validators.required],
      ubicacion: ['', Validators.required],
      capacidad: ['', [Validators.required, Validators.min(1)]]
    });
  }

  private loadEvento(id: number): void {
    const evento = this.eventoService.getEventoById(id);
    if (evento) {
      this.form.patchValue(evento);
    }
  }

  guardarEvento(): void {
    if (this.form.invalid) {
      alert('Por favor completa todos los campos correctamente');
      return;
    }

    const formValue = this.form.value;

    if (this.isEditing && this.eventId) {
      this.eventoService.actualizarEvento(this.eventId, formValue);
      alert('Evento actualizado exitosamente');
    } else {
      this.eventoService.crearEvento(formValue);
      alert('Evento creado exitosamente');
    }

    this.router.navigate(['/eventos']);
  }

  cancelar(): void {
    this.router.navigate(['/eventos']);
  }

  get nombre() {
    return this.form.get('nombre');
  }

  get descripcion() {
    return this.form.get('descripcion');
  }

  get fecha() {
    return this.form.get('fecha');
  }

  get ubicacion() {
    return this.form.get('ubicacion');
  }

  get capacidad() {
    return this.form.get('capacidad');
  }
}

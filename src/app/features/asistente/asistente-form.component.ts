import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AsistenteService } from '../../service/AsistenteService';
import { EventoService } from '../../service/EventoService';
import { Asistente } from '../../data/models/asistente.model';
import { Evento } from '../../data/models/evento.model';

@Component({
  selector: 'app-asistente-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './asistente-form.component.html',
  styleUrl: './asistente-form.component.css'
})
export class AsistenteFormComponent implements OnInit {
  form!: FormGroup;
  isEditing = false;
  asistenteId: number | null = null;
  eventoId: number | null = null;
  eventos: Evento[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private asistenteService: AsistenteService,
    private eventoService: EventoService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.cargarEventos();
    this.route.params.subscribe(params => {
      if (params['id']) {
        const id = params['id'];
        if (!isNaN(id) && id !== '0') {
          this.asistenteId = id;
          this.isEditing = true;
          this.loadAsistente(id);
        }
        if (params['eventoId']) {
          this.eventoId = params['eventoId'];
          this.form.patchValue({ eventoId: this.eventoId });
        }
      }
    });
  }

  private initForm(): void {
    this.form = this.formBuilder.group({
      nombres: ['', [Validators.required, Validators.minLength(3)]],
      apellidoPaterno: ['', [Validators.required, Validators.minLength(2)]],
      apellidoMaterno: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      fechaRegistro: ['', Validators.required],
      eventoId: ['', Validators.required]
    });
  }

  private cargarEventos(): void {
    this.eventoService.getEventos().subscribe(
      (eventos: Evento[]) => {
        this.eventos = eventos;
      }
    );
  }

  private loadAsistente(id: number): void {
    const asistente = this.asistenteService.getAsistenteById(id);
    if (asistente) {
      this.form.patchValue(asistente);
      this.eventoId = asistente.eventoId;
    }
  }

  guardarAsistente(): void {
    if (this.form.invalid) {
      alert('Por favor completa todos los campos correctamente');
      return;
    }

    const formValue = this.form.value;

    if (this.isEditing && this.asistenteId) {
      this.asistenteService.actualizarAsistente(this.asistenteId, formValue);
      alert('Asistente actualizado exitosamente');
    } else {
      this.asistenteService.crearAsistente(formValue);
      alert('Asistente creado exitosamente');
    }

    const redirectTo = this.eventoId ? `/asistentes/${this.eventoId}` : '/asistentes';
    this.router.navigate([redirectTo]);
  }

  cancelar(): void {
    const redirectTo = this.eventoId ? `/asistentes/${this.eventoId}` : '/asistentes';
    this.router.navigate([redirectTo]);
  }

  get nombres() {
    return this.form.get('nombres');
  }

  get apellidoPaterno() {
    return this.form.get('apellidoPaterno');
  }

  get apellidoMaterno() {
    return this.form.get('apellidoMaterno');
  }

  get email() {
    return this.form.get('email');
  }

  get fechaRegistro() {
    return this.form.get('fechaRegistro');
  }

  get eventoIdControl() {
    return this.form.get('eventoId');
  }
}

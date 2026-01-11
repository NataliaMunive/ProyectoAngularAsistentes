import { Routes } from '@angular/router';
import { Content } from './content/content';
import { EventoListComponent } from './features/evento/evento-list.component';
import { EventoFormComponent } from './features/evento-form/evento-form.component';
import { AsistenteListComponent } from './features/asistente/asistente-list.component';
import { AsistenteFormComponent } from './features/asistente/asistente-form.component';
import { CalculadoraComponent } from './features/calculadora/calculadora.component';

export const routes: Routes = [
  { path: 'home', component: Content },
  { path: 'calculadora', component: CalculadoraComponent },
  { path: 'eventos', component: EventoListComponent },
  { path: 'evento-form', component: EventoFormComponent },
  { path: 'evento-form/:id', component: EventoFormComponent },
  { path: 'asistentes', component: AsistenteListComponent },
  { path: 'asistentes/:id', component: AsistenteListComponent },
  { path: 'asistente-form/:eventoId', component: AsistenteFormComponent },
  { path: 'asistente-form/:id/:eventoId', component: AsistenteFormComponent },
  { path: '', redirectTo: '/eventos', pathMatch: 'full' },
];

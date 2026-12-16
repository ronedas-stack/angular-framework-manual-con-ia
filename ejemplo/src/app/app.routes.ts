import { Routes } from '@angular/router';
import { Inicio } from './paginas/inicio/inicio';
import { NoEncontrada } from './paginas/no-encontrada/no-encontrada';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Inicio · Gestor de tareas' },
  {
    path: 'tareas',
    title: 'Mis tareas',
    loadComponent: () => import('./tareas/tarea-lista/tarea-lista').then(m => m.TareaLista)
  },
  {
    path: 'acerca',
    title: 'Acerca de',
    loadComponent: () => import('./paginas/acerca/acerca').then(m => m.Acerca)
  },
  { path: '**', component: NoEncontrada, title: 'Página no encontrada' }
];

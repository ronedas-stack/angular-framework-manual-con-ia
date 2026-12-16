import { Route, Routes } from '@angular/router';
import { PAGINAS } from './core/paginas';
import { NoEncontrada } from './paginas/no-encontrada/no-encontrada';

export const routes: Routes = [
  // Una ruta por cada página del tutorial, con carga diferida
  ...PAGINAS.map((pagina): Route => ({
    path: pagina.ruta,
    pathMatch: 'full',
    title: pagina.titulo,
    loadComponent: pagina.cargar
  })),
  // Cualquier otra dirección (o un apartado que aún no se ha publicado)
  { path: '**', component: NoEncontrada, title: 'Página no encontrada' }
];

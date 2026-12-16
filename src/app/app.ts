import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cabecera } from './layout/cabecera/cabecera';
import { BarraProgreso } from './layout/barra-progreso/barra-progreso';
import { Indice } from './layout/indice/indice';
import { Pie } from './layout/pie/pie';
import { PrevNext } from './layout/prev-next/prev-next';
import { VolverArriba } from './layout/volver-arriba/volver-arriba';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Cabecera, BarraProgreso, Indice, Pie, PrevNext, VolverArriba],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  /** Enlace «Saltar al contenido»: lleva el foco del teclado al contenido principal */
  protected saltarAlContenido(): void {
    document.getElementById('contenido')?.focus();
  }
}

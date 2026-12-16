import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PAGINAS } from '../../core/paginas';

@Component({
  selector: 'app-portada',
  imports: [RouterLink],
  templateUrl: './portada.html'
})
export class Portada {
  /** Todas las páginas menos la propia portada */
  protected readonly apartados = PAGINAS.filter((pagina) => pagina.ruta !== '');
}

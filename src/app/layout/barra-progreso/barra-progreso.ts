import { Component, signal } from '@angular/core';

/** Barra fina arriba de la pantalla que muestra cuánto se ha leído */
@Component({
  selector: 'app-barra-progreso',
  template: '<div id="progreso" [style.width.%]="porcentaje()"></div>',
  host: {
    '(window:scroll)': 'actualizar()',
    '(window:resize)': 'actualizar()'
  }
})
export class BarraProgreso {
  protected readonly porcentaje = signal(0);

  protected actualizar(): void {
    const recorrido = document.documentElement.scrollHeight - window.innerHeight;
    this.porcentaje.set(recorrido > 0 ? (window.scrollY / recorrido) * 100 : 0);
  }
}

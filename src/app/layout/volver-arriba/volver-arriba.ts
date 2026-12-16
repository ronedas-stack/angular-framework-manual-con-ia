import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-volver-arriba',
  templateUrl: './volver-arriba.html',
  host: { '(window:scroll)': 'alDesplazar()' }
})
export class VolverArriba {
  /** Solo se muestra cuando se ha bajado un poco */
  protected readonly visible = signal(false);

  protected alDesplazar(): void {
    this.visible.set(window.scrollY > 600);
  }

  protected subir(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

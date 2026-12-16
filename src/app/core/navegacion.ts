import { Injectable, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { PAGINAS } from './paginas';

/** Sabe en qué página estamos y cuáles son la anterior y la siguiente */
@Injectable({ providedIn: 'root' })
export class Navegacion {
  private readonly router = inject(Router);

  /** URL actual como señal: cambia cada vez que termina una navegación */
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((evento): evento is NavigationEnd => evento instanceof NavigationEnd),
      map((evento) => evento.urlAfterRedirects)
    ),
    { initialValue: this.router.url }
  );

  /** '/instalacion#algo' → 'instalacion' */
  readonly rutaActual = computed(() => this.url().split(/[?#]/)[0].replace(/^\/+/, ''));

  private readonly posicion = computed(() =>
    PAGINAS.findIndex((pagina) => pagina.ruta === this.rutaActual())
  );

  readonly anterior = computed(() => {
    const i = this.posicion();
    return i > 0 ? PAGINAS[i - 1] : undefined;
  });

  readonly siguiente = computed(() => {
    const i = this.posicion();
    return i >= 0 && i < PAGINAS.length - 1 ? PAGINAS[i + 1] : undefined;
  });
}

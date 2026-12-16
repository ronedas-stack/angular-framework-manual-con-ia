import { Component, DestroyRef, Injector, afterNextRender, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

interface Titulo {
  id: string;
  texto: string;
}

/** Índice «En esta página» con los títulos <h2> de la página actual */
@Component({
  selector: 'app-indice',
  templateUrl: './indice.html',
  host: {
    class: 'toc',
    role: 'complementary',
    'aria-label': 'En esta página',
    '[hidden]': 'titulos().length === 0'
  }
})
export class Indice {
  private readonly injector = inject(Injector);
  private observador?: IntersectionObserver;

  protected readonly titulos = signal<Titulo[]>([]);
  /** Título que se está leyendo ahora */
  protected readonly activo = signal('');

  constructor() {
    // Tras cada navegación, esperar a que la página nueva se pinte y leer sus títulos
    inject(Router).events
      .pipe(filter((evento) => evento instanceof NavigationEnd), takeUntilDestroyed())
      .subscribe(() => afterNextRender(() => this.leerTitulos(), { injector: this.injector }));
    inject(DestroyRef).onDestroy(() => this.observador?.disconnect());
  }

  protected irA(evento: Event, id: string): void {
    evento.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  private leerTitulos(): void {
    const encabezados = Array.from(document.querySelectorAll<HTMLElement>('.contenido article h2'));
    this.titulos.set(
      encabezados.map((h2, i) => {
        if (!h2.id) {
          h2.id = crearId(h2.textContent ?? '', i);
        }
        return { id: h2.id, texto: (h2.textContent ?? '').trim() };
      })
    );
    this.activo.set('');

    // Resaltar en el índice el título que está en la parte de arriba de la pantalla
    this.observador?.disconnect();
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (entrada.isIntersecting) {
            this.activo.set(entrada.target.id);
          }
        }
      },
      { rootMargin: '0px 0px -70% 0px' }
    );
    encabezados.forEach((h2) => observador.observe(h2));
    this.observador = observador;
  }
}

/** «¿Qué es Angular?» → «que-es-angular» */
function crearId(texto: string, posicion: number): string {
  const id = texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return id || `seccion-${posicion}`;
}

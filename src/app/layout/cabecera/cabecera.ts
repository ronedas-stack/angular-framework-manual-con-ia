import { Component, computed, ElementRef, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { PAGINAS } from '../../core/paginas';
import { Tema } from '../../core/tema';

@Component({
  selector: 'app-cabecera',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './cabecera.html',
  host: {
    class: 'cabecera',
    role: 'banner',
    '(document:click)': 'alHacerClic($event)',
    '(document:keydown.escape)': 'cerrar()'
  }
})
export class Cabecera {
  private readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef);
  protected readonly tema = inject(Tema);

  /** ¿Está desplegado el menú hamburguesa? */
  protected readonly abierto = signal(false);

  /** Texto escrito en el buscador */
  protected readonly consulta = signal('');

  /** Páginas que coinciden con la búsqueda (todas si no se ha escrito nada) */
  protected readonly paginas = computed(() => {
    const texto = normalizar(this.consulta());
    return PAGINAS.filter((pagina) => normalizar(`${pagina.titulo} ${pagina.resumen}`).includes(texto));
  });

  protected alternar(): void {
    this.abierto.update((valor) => !valor);
  }

  protected cerrar(): void {
    this.abierto.set(false);
  }

  protected buscar(texto: string): void {
    this.consulta.set(texto);
    this.abierto.set(true);
  }

  /** Si se pulsa fuera de la cabecera, el menú se cierra */
  protected alHacerClic(evento: MouseEvent): void {
    if (!this.elemento.nativeElement.contains(evento.target as Node)) {
      this.cerrar();
    }
  }
}

/** Pasa a minúsculas y quita las tildes: «Instalación» → «instalacion» */
function normalizar(texto: string): string {
  return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

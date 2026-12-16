import { DestroyRef, Directive, ElementRef, Renderer2, inject } from '@angular/core';

/** Se aplica sola a cada <pre> y le añade un botón «Copiar» */
@Directive({
  selector: 'pre'
})
export class CopiarCodigo {
  private readonly bloque = inject<ElementRef<HTMLPreElement>>(ElementRef).nativeElement;
  private readonly renderer = inject(Renderer2);

  constructor() {
    const boton: HTMLButtonElement = this.renderer.createElement('button');
    this.renderer.setAttribute(boton, 'type', 'button');
    this.renderer.addClass(boton, 'copiar');
    this.mostrar(boton, 'bi-clipboard', 'Copiar');
    const quitarEscucha = this.renderer.listen(boton, 'click', () => this.copiar(boton));
    this.renderer.appendChild(this.bloque, boton);
    inject(DestroyRef).onDestroy(quitarEscucha);
  }

  private copiar(boton: HTMLButtonElement): void {
    const texto = this.bloque.querySelector('code')?.innerText ?? '';
    // La API del portapapeles solo existe en HTTPS y en localhost
    const copia = navigator.clipboard
      ? navigator.clipboard.writeText(texto)
      : Promise.reject(new Error('Portapapeles no disponible'));
    copia
      .then(() => this.mostrar(boton, 'bi-check2', '¡Copiado!'))
      .catch(() => this.mostrar(boton, 'bi-x-lg', 'Error'))
      .finally(() => setTimeout(() => this.mostrar(boton, 'bi-clipboard', 'Copiar'), 1600));
  }

  private mostrar(boton: HTMLButtonElement, icono: string, texto: string): void {
    this.renderer.setProperty(boton, 'innerHTML', `<i class="bi ${icono}" aria-hidden="true"></i> ${texto}`);
  }
}

import { Injectable, effect, signal } from '@angular/core';

const CLAVE = 'tema';

/** Modo claro u oscuro. Si el usuario no ha elegido, se usa el del sistema operativo. */
@Injectable({ providedIn: 'root' })
export class Tema {
  readonly oscuro = signal(leerPreferencia());

  constructor() {
    // Cada vez que cambia la señal se aplica (o se quita) la clase «oscuro» en <html>
    effect(() => document.documentElement.classList.toggle('oscuro', this.oscuro()));
  }

  alternar(): void {
    this.oscuro.update((valor) => !valor);
    // Solo se guarda cuando el usuario elige: así, mientras no lo haga, se sigue al sistema
    try {
      localStorage.setItem(CLAVE, this.oscuro() ? 'oscuro' : 'claro');
    } catch {
      // Navegación privada: no se puede guardar, pero el tema funciona igual
    }
  }
}

function leerPreferencia(): boolean {
  try {
    const guardado = localStorage.getItem(CLAVE);
    if (guardado) return guardado === 'oscuro';
  } catch {
    // Sin acceso a localStorage: se usa la preferencia del sistema
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
}

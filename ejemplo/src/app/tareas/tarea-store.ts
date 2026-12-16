import { Injectable, computed, effect, signal } from '@angular/core';
import { Tarea } from './tarea';

const CLAVE = 'gestor-tareas';

@Injectable({ providedIn: 'root' })
export class TareaStore {
  // Estado privado: solo el servicio puede modificarlo
  private readonly _tareas = signal<Tarea[]>(this.cargar());

  // Estado público de solo lectura y valores derivados
  readonly tareas = this._tareas.asReadonly();
  readonly pendientes = computed(() => this._tareas().filter(t => !t.hecha).length);

  constructor() {
    // Cada vez que cambian las tareas, se guardan en el navegador
    effect(() => localStorage.setItem(CLAVE, JSON.stringify(this._tareas())));
  }

  agregar(titulo: string): void {
    const texto = titulo.trim();
    if (!texto) return;
    this._tareas.update(lista => [...lista, { id: Date.now(), titulo: texto, hecha: false }]);
  }

  alternar(id: number): void {
    this._tareas.update(lista =>
      lista.map(t => (t.id === id ? { ...t, hecha: !t.hecha } : t))
    );
  }

  eliminar(id: number): void {
    this._tareas.update(lista => lista.filter(t => t.id !== id));
  }

  private cargar(): Tarea[] {
    try {
      return JSON.parse(localStorage.getItem(CLAVE) ?? '[]');
    } catch {
      return [];
    }
  }
}

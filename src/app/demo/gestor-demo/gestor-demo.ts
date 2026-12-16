import { Component, ElementRef, computed, effect, inject, signal } from '@angular/core';

interface Tarea {
  id: number;
  titulo: string;
  hecha: boolean;
}

type Filtro = 'todas' | 'pendientes' | 'hechas';

const CLAVE = 'angular-framework-manual-demo';
const EJEMPLO: Tarea[] = [
  { id: 1, titulo: 'Instalar Node.js y Angular CLI', hecha: true },
  { id: 2, titulo: 'Crear el proyecto con ng new', hecha: false },
  { id: 3, titulo: 'Publicar en GitHub Pages', hecha: false }
];

/** Versión reducida del «Gestor de tareas» del apartado 4 */
@Component({
  selector: 'app-gestor-demo',
  templateUrl: './gestor-demo.html',
  styleUrl: './gestor-demo.css'
})
export class GestorDemo {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  // Estado: señales con la lista, el filtro activo y la tarea que se está editando
  protected readonly tareas = signal<Tarea[]>(cargar());
  protected readonly filtro = signal<Filtro>('todas');
  protected readonly editando = signal<number | null>(null);
  protected readonly filtros: { valor: Filtro; texto: string }[] = [
    { valor: 'todas', texto: 'Todas' },
    { valor: 'pendientes', texto: 'Pendientes' },
    { valor: 'hechas', texto: 'Hechas' }
  ];

  // Valores derivados: se recalculan solo cuando cambian las señales de las que dependen
  protected readonly pendientes = computed(() => this.tareas().filter((t) => !t.hecha).length);
  protected readonly visibles = computed(() => {
    const filtro = this.filtro();
    return this.tareas().filter((t) => filtro === 'todas' || (filtro === 'hechas') === t.hecha);
  });

  constructor() {
    // Efecto: cada vez que cambian las tareas, se guardan en el navegador
    effect(() => {
      try {
        localStorage.setItem(CLAVE, JSON.stringify(this.tareas()));
      } catch {
        // Navegación privada: la demo funciona, pero no se guarda
      }
    });
  }

  protected anadir(evento: Event, campo: HTMLInputElement): void {
    evento.preventDefault();
    const texto = campo.value.trim();
    if (!texto) return;
    this.tareas.update((lista) => [...lista, { id: Date.now(), titulo: texto, hecha: false }]);
    campo.value = '';
    campo.focus();
  }

  protected alternar(id: number): void {
    this.tareas.update((lista) => lista.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)));
  }

  protected eliminar(id: number): void {
    this.tareas.update((lista) => lista.filter((t) => t.id !== id));
  }

  protected editar(id: number): void {
    this.editando.set(id);
    // Cuando Angular haya pintado el campo de edición, se le pone el foco
    setTimeout(() => this.host.nativeElement.querySelector<HTMLInputElement>('.edicion')?.focus());
  }

  protected guardar(id: number, campo: HTMLInputElement): void {
    if (this.editando() !== id) return; // ya se guardó o se canceló (evita el doble guardado del blur)
    const texto = campo.value.trim();
    if (texto) {
      this.tareas.update((lista) => lista.map((t) => (t.id === id ? { ...t, titulo: texto } : t)));
    }
    this.editando.set(null);
  }

  protected cancelar(): void {
    this.editando.set(null);
  }

  protected restaurar(): void {
    this.tareas.set(EJEMPLO);
    this.filtro.set('todas');
    this.editando.set(null);
  }
}

function cargar(): Tarea[] {
  try {
    const guardado = localStorage.getItem(CLAVE);
    return guardado ? (JSON.parse(guardado) as Tarea[]) : EJEMPLO;
  } catch {
    return EJEMPLO;
  }
}

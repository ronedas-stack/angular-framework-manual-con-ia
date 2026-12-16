import { Component, inject } from '@angular/core';
import { TareaStore } from '../tarea-store';
import { TareaItem } from '../tarea-item/tarea-item';

@Component({
  selector: 'app-tarea-lista',
  imports: [TareaItem],
  templateUrl: './tarea-lista.html',
  styleUrl: './tarea-lista.css'
})
export class TareaLista {
  protected readonly store = inject(TareaStore);

  protected anadir(evento: Event, campo: HTMLInputElement): void {
    evento.preventDefault();          // evita que el formulario recargue la página
    this.store.agregar(campo.value);
    campo.value = '';
    campo.focus();
  }
}

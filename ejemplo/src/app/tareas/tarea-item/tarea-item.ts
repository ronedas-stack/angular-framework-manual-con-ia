import { Component, input, output } from '@angular/core';
import { Tarea } from '../tarea';

@Component({
  selector: 'app-tarea-item',
  templateUrl: './tarea-item.html',
  styleUrl: './tarea-item.css'
})
export class TareaItem {
  readonly tarea = input.required<Tarea>();   // dato que llega del padre
  readonly alternar = output<number>();       // eventos que salen hacia el padre
  readonly eliminar = output<number>();
}

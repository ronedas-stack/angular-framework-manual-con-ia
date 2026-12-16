import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Navegacion } from '../../core/navegacion';

@Component({
  selector: 'app-prev-next',
  imports: [RouterLink],
  templateUrl: './prev-next.html',
  host: { class: 'prev-next', role: 'navigation', 'aria-label': 'Paginación' }
})
export class PrevNext {
  protected readonly navegacion = inject(Navegacion);
}

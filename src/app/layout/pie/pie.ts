import { Component } from '@angular/core';

@Component({
  selector: 'app-pie',
  templateUrl: './pie.html',
  host: { class: 'pie', role: 'contentinfo' }
})
export class Pie {
  protected readonly anio = new Date().getFullYear();
}

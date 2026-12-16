import { Component } from '@angular/core';
import { CopiarCodigo } from '../../compartido/copiar-codigo';
import { EnlaceExterno } from '../../compartido/enlace-externo';

@Component({
  selector: 'app-funcionamiento',
  imports: [CopiarCodigo, EnlaceExterno],
  templateUrl: './funcionamiento.html'
})
export class Funcionamiento {}

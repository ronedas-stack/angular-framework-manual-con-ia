import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EnlaceExterno } from '../../compartido/enlace-externo';

@Component({
  selector: 'app-justificacion',
  imports: [RouterLink, EnlaceExterno],
  templateUrl: './justificacion.html'
})
export class Justificacion {}

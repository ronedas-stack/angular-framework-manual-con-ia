import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CopiarCodigo } from '../../compartido/copiar-codigo';

@Component({
  selector: 'app-primeros-pasos',
  imports: [RouterLink, CopiarCodigo],
  templateUrl: './primeros-pasos.html'
})
export class PrimerosPasos {}

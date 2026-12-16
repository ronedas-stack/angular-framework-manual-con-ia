import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EnlaceExterno } from '../../compartido/enlace-externo';

@Component({
  selector: 'app-conclusiones',
  imports: [RouterLink, EnlaceExterno],
  templateUrl: './conclusiones.html'
})
export class Conclusiones {}

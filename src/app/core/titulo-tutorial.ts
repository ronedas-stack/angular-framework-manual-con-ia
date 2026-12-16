import { Injectable, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

/** Añade « · Tutorial de Angular» al título de cada ruta */
@Injectable({ providedIn: 'root' })
export class TituloTutorial extends TitleStrategy {
  private readonly title = inject(Title);

  override updateTitle(estado: RouterStateSnapshot): void {
    const titulo = this.buildTitle(estado);
    this.title.setTitle(titulo ? `${titulo} · Tutorial de Angular` : 'Tutorial de Angular');
  }
}

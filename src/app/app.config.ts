import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { TitleStrategy, provideRouter, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';
import { TituloTutorial } from './core/titulo-tutorial';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      // Al cambiar de página, la nueva se muestra desde arriba
      withInMemoryScrolling({ scrollPositionRestoration: 'top' })
    ),
    // Título de la pestaña: «2. Instalación · Tutorial de Angular»
    { provide: TitleStrategy, useClass: TituloTutorial }
  ]
};

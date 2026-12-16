# Angular Framework Manual

Tutorial web de **Angular 22 desde cero**, construido con el propio Angular: cada página del tutorial es un componente y la web sirve a la vez de ejemplo de lo que explica.

**Web publicada:** https://ronedas-stack.github.io/angular-framework-manual/
**Autor:** Francisco Manuel Villarraso Macías

## Contenido

| Ruta | Página |
|---|---|
| `/` | Portada, objetivos e índice |
| `/justificacion` | 1. Justificación |
| `/instalacion` | 2. Instalación |
| `/primeros-pasos` | 3. Primeros pasos |
| `/utilizacion` | 4. Utilización (con demo del gestor de tareas en vivo) |
| `/funcionamiento` | 5. Funcionamiento (incluye CSR, SSR y SSG) |
| `/conclusiones` | 6. Conclusiones |
| `/glosario` | Glosario |
| `/bibliografia` | Bibliografía (APA) |
| `/historial` | Historial de versiones |

## Funcionalidades

- Menú hamburguesa generado a partir de la lista de páginas (`src/app/core/paginas.ts`), con buscador.
- Rutas con carga diferida (`loadComponent`) y página «no encontrada».
- Botones «Anterior / Siguiente» (servicio `Navegacion`) y título de pestaña propio (`TituloTutorial`).
- Modo claro/oscuro con señales: sigue al sistema operativo hasta que el usuario elige, y se recuerda en `localStorage` sin parpadeo al cargar.
- Directiva `CopiarCodigo` (botón «Copiar» en cada bloque de código) y directiva `EnlaceExterno`.
- Índice «En esta página», barra de progreso de lectura, botón «volver arriba» y enlace «Saltar al contenido».
- Demo del gestor de tareas (`signal`, `computed`, `effect`, `@if`, `@for`) con filtros, edición y persistencia.

## Requisitos

- Node.js ^22.22 o >= 24.13.1
- Angular CLI 22 (`npm install -g @angular/cli`)

## Puesta en marcha

```bash
npm install
ng serve -o
```

## Compilar y publicar en GitHub Pages

```bash
ng build      # genera dist/angular-framework-manual/browser
ng deploy     # publica en la rama gh-pages
```

El `baseHref` de la publicación está en `angular.json` (`deploy.options.baseHref`) y vale `/angular-framework-manual/`. **Tiene que coincidir con el nombre del repositorio**: si el repositorio se llama de otra forma, cambia ese valor o la web se quedará en blanco.

En GitHub: *Settings → Pages → Source: Deploy from a branch → `gh-pages` / root*.

## Estructura

```
src/app/
├── core/         servicios y configuración (páginas, navegación, tema, título)
├── layout/       cabecera, pie, índice, barra de progreso, anterior/siguiente, volver arriba
├── compartido/   directivas reutilizables (copiar código, enlaces externos)
├── demo/         componente de la demo del gestor de tareas
└── paginas/      un componente por página del tutorial
public/img/       imágenes del tutorial
ejemplo/          código completo del gestor de tareas del apartado 4
```

El proyecto se entrega sin ficheros de pruebas (`.spec.ts`); `angular.json` está configurado para que `ng generate` no los cree.

## Licencia

GPL-3.0 (ver `LICENSE`).

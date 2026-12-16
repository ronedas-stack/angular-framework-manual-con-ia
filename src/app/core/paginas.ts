import { Type } from '@angular/core';

/** Datos de cada página: se usan en las rutas, el menú, la portada y la navegación */
export interface Pagina {
  /** Ruta sin la barra inicial ('' es la portada) */
  ruta: string;
  /** Texto del menú, de las tarjetas y del título de la pestaña */
  titulo: string;
  /** Descripción corta para la tarjeta de la portada */
  resumen: string;
  /** Carga diferida del componente de la página */
  cargar: () => Promise<Type<unknown>>;
}

/** Páginas publicadas, en el orden de lectura del tutorial */
export const PAGINAS: Pagina[] = [
  {
    ruta: '',
    titulo: 'Inicio',
    resumen: 'Portada del tutorial.',
    cargar: () => import('../paginas/portada/portada').then((m) => m.Portada)
  },
  {
    ruta: 'justificacion',
    titulo: '1. Justificación',
    resumen: 'Para qué sirve Angular, aplicaciones, lenguajes y prerrequisitos.',
    cargar: () => import('../paginas/justificacion/justificacion').then((m) => m.Justificacion)
  },
  {
    ruta: 'instalacion',
    titulo: '2. Instalación',
    resumen: 'Node.js, Angular CLI, versiones, rutas y variables de entorno.',
    cargar: () => import('../paginas/instalacion/instalacion').then((m) => m.Instalacion)
  },
  {
    ruta: 'primeros-pasos',
    titulo: '3. Primeros pasos',
    resumen: 'Crear el proyecto y mostrar un «Hola Mundo» en el navegador.',
    cargar: () => import('../paginas/primeros-pasos/primeros-pasos').then((m) => m.PrimerosPasos)
  },
  {
    ruta: 'utilizacion',
    titulo: '4. Utilización',
    resumen: 'Una aplicación base de tareas: componentes, servicio y rutas.',
    cargar: () => import('../paginas/utilizacion/utilizacion').then((m) => m.Utilizacion)
  },
  {
    ruta: 'funcionamiento',
    titulo: '5. Funcionamiento',
    resumen: 'Ficheros, plantillas, signals, DI, compilación y despliegue.',
    cargar: () => import('../paginas/funcionamiento/funcionamiento').then((m) => m.Funcionamiento)
  },
  {
    ruta: 'conclusiones',
    titulo: '6. Conclusiones',
    resumen: 'Alcance del tutorial, objetivos conseguidos y siguientes pasos.',
    cargar: () => import('../paginas/conclusiones/conclusiones').then((m) => m.Conclusiones)
  },
  {
    ruta: 'glosario',
    titulo: 'Glosario',
    resumen: 'Términos clave de Angular explicados en una línea.',
    cargar: () => import('../paginas/glosario/glosario').then((m) => m.Glosario)
  },
  {
    ruta: 'bibliografia',
    titulo: 'Bibliografía',
    resumen: 'Documentación oficial y recursos consultados.',
    cargar: () => import('../paginas/bibliografia/bibliografia').then((m) => m.Bibliografia)
  },
  {
    ruta: 'historial',
    titulo: 'Historial de versiones',
    resumen: 'Qué se ha añadido en cada entrega del tutorial.',
    cargar: () => import('../paginas/historial/historial').then((m) => m.Historial)
  }
];

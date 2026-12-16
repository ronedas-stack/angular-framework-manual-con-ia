# Ejemplo: Gestor de tareas (Angular 22)

Código fuente de la aplicación construida en el apartado 4 del tutorial.
Solo incluye la carpeta `src/`; el resto de ficheros los genera la CLI.

## Cómo probarlo

```bash
ng new gestor-tareas --style=css --ssr=false
cd gestor-tareas
# Sustituye la carpeta src/ del proyecto por la de este ejemplo
ng serve -o
```

## Publicarlo en GitHub Pages

```bash
ng add angular-cli-ghpages
ng deploy --base-href=/gestor-tareas/
```

# TV Guide: Buscador de Series

Evaluación de la materia de Programación Web. Aplicación en Angular que busca series de televisión en la API pública de TVmaze y permite armar una lista de seguimiento guardada en el navegador.

## Funcionalidades

- Búsqueda de series por nombre.
- Tarjetas con imagen y calificación; las series con calificación de 8 o más se destacan.
- Botón para seguir o dejar de seguir cada serie.
- Lista de seguimiento guardada en `localStorage` con la clave `mi_watchlist`. Cada elemento guarda el ID, el título con el año de estreno y si es una serie destacada.

## Tecnologías

- Angular 20 con renderizado del lado del servidor
- TypeScript y CSS
- HttpClient y la API de TVmaze (`https://api.tvmaze.com`)
- Web Storage API

## Ejecución

```bash
npm install
npx ng serve
```

La aplicación queda disponible en `http://localhost:4200`. Para generar la versión de producción:

```bash
npx ng build
```

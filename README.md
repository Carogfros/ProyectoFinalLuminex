# Luminex Studio

Sitio web institucional estático desarrollado con **HTML5**, **SASS** y **Bootstrap 5**.

## Estructura del proyecto

```
ProyectoFinal/
├── index.html
├── pages/
│   ├── nosotros.html
│   ├── servicios.html
│   ├── proyectos.html
│   └── contacto.html
├── assets/
│   ├── css/style.css      ← CSS compilado
│   ├── scss/              ← Fuentes SASS
│   ├── js/main.js
│   └── img/
└── package.json
```

## Tecnologías

- HTML5 semántico
- SASS (variables, mixins, partials, nesting, @extend)
- Bootstrap 5.3 (CDN)
- AOS (animaciones al scroll)
- JavaScript vanilla

## Cómo ver el sitio en local

1. Abrí `index.html` en el navegador, o
2. Usá Live Server en VS Code / Cursor.

## Compilar SASS (opcional)

```bash
npm install
npm run build
```

## Deploy

El sitio es estático. Podés publicarlo en **Netlify** o **Vercel** conectando este repositorio de GitHub.

- **Netlify:** arrastrá la carpeta del proyecto o conectá el repo (sin comando de build).
- **Vercel:** importá el repo, framework preset **Other**, sin build command.

## Autor

Proyecto final — Luminex Studio

# Luminex Studio

Sitio web institucional desarrollado como proyecto final del curso de Desarrollo Web.

Luminex Studio es una agencia creativa ficticia orientada a brindar servicios de diseño web, branding y soluciones digitales. El objetivo del proyecto fue desarrollar un sitio moderno, responsive y optimizado para ofrecer una experiencia de navegación clara y profesional.

## Demo Online

https://luminex-studio-carolinag.netlify.app/

---

## Tecnologías Utilizadas

- HTML5
- SASS (SCSS)
- Bootstrap 5.3
- JavaScript Vanilla
- AOS (Animate On Scroll)
- Git y GitHub
- Netlify

---

## Características del Proyecto

- Sitio institucional multipágina
- Diseño responsive para desktop, tablet y mobile
- Navegación entre 5 páginas
- Estructura semántica HTML5
- Optimización SEO básica
- Componentes personalizados sobre Bootstrap
- Animaciones y efectos visuales
- Organización modular de estilos mediante SASS

---

## Estructura del Proyecto

```text
ProyectoFinal/
│
├── index.html
│
├── pages/
│   ├── nosotros.html
│   ├── servicios.html
│   ├── proyectos.html
│   └── contacto.html
│
├── assets/
│   ├── css/
│   │   └── style.css
│   │
│   ├── scss/
│   │   ├── base/
│   │   ├── components/
│   │   ├── layout/
│   │   ├── pages/
│   │   └── style.scss
│   │
│   ├── img/
│   └── js/
│       └── main.js
│
├── package.json
└── README.md
```

---

## Implementación de SASS

El proyecto utiliza una estructura modular basada en partials para facilitar el mantenimiento y la escalabilidad de los estilos.

Se aplicaron:

- Variables
- Nesting
- Mixins
- Partials
- Extend
- Media Queries

---

## Instalación Local

Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Ingresar al proyecto:

```bash
cd ProyectoFinal
```

Instalar dependencias:

```bash
npm install
```

Compilar SASS:

```bash
npm run build
```

También puede visualizarse directamente utilizando Live Server en Visual Studio Code.

---

## Publicación

El proyecto se encuentra desplegado en Netlify y puede visualizarse desde cualquier dispositivo con acceso a internet.

---

## Autor

Carolina Goldaracena

Proyecto Final - Desarrollo Web
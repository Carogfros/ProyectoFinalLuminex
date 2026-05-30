# Guía: GitHub + Netlify (para la entrega)

Seguí estos pasos en orden. Podés copiar y pegar los comandos en **PowerShell** o en la terminal de Cursor.

---

## Parte 1 — Subir a GitHub

### Paso 1: Abrir terminal en la carpeta del proyecto

```powershell
cd "c:\Users\carog\Desktop\Mis Proyectos\ProyectoFinal"
```

### Paso 2: Inicializar Git y hacer commits

```powershell
git init
git add .
git status
```

Si es la primera vez que usás Git en esta PC, configurá tu nombre (solo una vez):

```powershell
git config user.email "tu-email@ejemplo.com"
git config user.name "Tu Nombre"
```

Hacé commits separados (queda mejor para la captura del historial):

```powershell
git commit -m "feat: estructura inicial del proyecto y archivos HTML"
```

Si ya habías hecho un commit antes, usá mensajes distintos para cambios nuevos:

```powershell
git add .
git commit -m "feat: estilos SASS, responsive y animaciones"
```

```powershell
git add .
git commit -m "docs: README y configuración para deploy en Netlify"
```

### Paso 3: Crear repositorio en GitHub

1. Entrá a [https://github.com/new](https://github.com/new)
2. Nombre del repo: `luminex-studio` (o el que prefieras)
3. **Público**
4. **No** marques "Add a README" (ya tenés uno)
5. Clic en **Create repository**

### Paso 4: Conectar y subir

Reemplazá `TU_USUARIO` por tu usuario de GitHub:

```powershell
git branch -M main
git remote add origin https://github.com/TU_USUARIO/luminex-studio.git
git push -u origin main
```

Te pedirá iniciar sesión en GitHub (navegador o token).

**Capturas para el PDF (sección 5):**
- Pantalla del repositorio en GitHub con los archivos
- Pestaña **Commits** con el historial de mensajes

---

## Parte 2 — Publicar en Netlify (demo online)

### Opción A — Desde GitHub (recomendada)

1. Entrá a [https://app.netlify.com](https://app.netlify.com) e iniciá sesión (con GitHub).
2. **Add new site** → **Import an existing project**
3. Elegí **GitHub** y autorizá Netlify
4. Seleccioná el repo `luminex-studio`
5. Configuración:
   - **Branch:** `main`
   - **Build command:** (dejar vacío)
   - **Publish directory:** `.` (punto = raíz del proyecto)
6. **Deploy site**

En 1–2 minutos tendrás una URL como:  
`https://luminex-studio-xxxxx.netlify.app`

Podés cambiar el nombre en: **Site configuration** → **Domain management** → **Options** → **Edit site name**

### Opción B — Arrastrar carpeta (rápida, sin Git)

1. [https://app.netlify.com/drop](https://app.netlify.com/drop)
2. Arrastrá la carpeta `ProyectoFinal` completa
3. Copiá la URL que te da Netlify

*(Para la entrega, la opción A con GitHub suele valorarse más.)*

---

## Parte 3 — Capturas para el documento (secciones 4 y 6)

### Responsive (Desktop / Tablet / Mobile)

1. Abrí tu sitio en Chrome (local o la URL de Netlify)
2. **F12** → icono de móvil/tablet (o `Ctrl+Shift+M`)
3. Elegí dispositivo:
   - **Desktop:** 1440px o pantalla completa
   - **Tablet:** iPad (768px)
   - **Mobile:** iPhone 12/13 (390px)
4. Capturá **index.html** y al menos una página secundaria (ej. contacto)

### Qué escribir en el PDF

**Sección 4 — Responsive y estilos avanzados**
- Capturas en los 3 tamaños
- Captura de `assets/scss/layout/_responsive.scss` o del `@media` en `style.css`
- Captura de código con `data-aos` en HTML
- Texto breve: uso de Bootstrap grid + media queries + AOS + transiciones en cards

**Sección 6 — Demo**
- URL completa: `https://tu-sitio.netlify.app`
- Mismas 3 capturas pero del sitio **publicado** (no solo local)

---

## Comandos útiles después

```powershell
# Ver estado
git status

# Subir cambios nuevos
git add .
git commit -m "fix: actualizar ubicación a Montevideo"
git push
```

Netlify redeploya solo al hacer push si conectaste GitHub.

---

## Problemas frecuentes

| Problema | Solución |
|----------|----------|
| `git no se reconoce` | Instalá Git: https://git-scm.com/download/win |
| Error al hacer push | Verificá usuario/contraseña o usá Personal Access Token en GitHub |
| Sitio sin estilos en Netlify | Publish directory debe ser `.` y debe existir `assets/css/style.css` |
| 404 en páginas internas | En Netlify, el archivo `netlify.toml` ya está configurado para sitio estático |

---

## Checklist final de entrega

- [ ] Repo en GitHub con varios commits
- [ ] Capturas del repo y del historial de commits
- [ ] Sitio publicado en Netlify o Vercel
- [ ] URL visible en el PDF
- [ ] Capturas desktop / tablet / mobile del sitio online
- [ ] PDF o Google Slides con las 6 secciones

# Portafolio de Manuel Peñalva Rubí

Sitio estático (HTML, CSS y JavaScript) sin dependencias, servicios de pago ni formularios.

## Estructura

```
index.html                    Inicio, áreas, Sobre mí, Proyectos, Contacto
proyectos/
  nemory-pets.html
  amazon-fba.html
  community-management.html
assets/
  css/styles.css              Colores y tipografía (variables al inicio)
  js/main.js                  Menú móvil
  img/                        Icono e imagen para compartir
  fonts/                      Tipografías incluidas y sus licencias
.nojekyll                     Archivo vacío para GitHub Pages
```

Para verlo en tu computadora, descomprime el ZIP y abre `index.html` con doble clic.

## Publicar en GitHub Pages (desde el navegador)

1. Entra a github.com con tu cuenta.
2. Pulsa **New repository**, nómbralo `portafolio`, márcalo como **Public** y créalo.
3. En el repositorio vacío, pulsa **uploading an existing file**.
4. Arrastra el **contenido** de la carpeta `portafolio` (no la carpeta en sí). `index.html` debe quedar en la raíz.
5. Pulsa **Commit changes**.
6. Ve a **Settings > Pages**. En **Source** elige **Deploy from a branch**, rama `main`, carpeta `/ (root)`, y guarda.
7. Espera unos minutos. La dirección aparece en esa misma pantalla, con la forma `https://TU-USUARIO.github.io/portafolio/`.

El repositorio es público: no subas documentos personales ni datos de clientes.

## Pendiente antes de enviarlo a reclutadores

En `index.html` falta LinkedIn. Cuando tengas tu perfil, reemplaza la etiqueta amarilla; si vas a publicar antes, borra esa línea.

**Enlaces:** verifica que el artículo y el repositorio de Amazon FBA abran correctamente.

**Imágenes:** no necesitas ninguna. Si quieres añadir capturas de tus proyectos, guárdalas en `assets/img/` (formato WebP, máximo 1600 px de ancho y unos 200 KB) e insértalas así:

```html
<img src="../assets/img/nombre.webp" alt="Descripción de la imagen" width="1600" height="900" loading="lazy">
```

No publiques material con datos de terceros ni contenido del curso que no sea tuyo.

## Cómo actualizar el contenido

1. En GitHub, abre el archivo y pulsa el icono del lápiz.
2. Busca el texto que quieras cambiar.
3. Edítalo sin borrar las etiquetas que lo rodean. En una etiqueta amarilla, reemplázala **completa**.

```html
Antes:   <span class="todo">[COMPLETAR: fechas]</span>
Después: 2023 a 2024
```

4. Pulsa **Commit changes**. El sitio se actualiza en unos minutos.

Si no tienes un dato, borra la línea o sección entera antes de publicar. Si cambias el menú o el pie de página, repite el cambio en las cuatro páginas.

Para añadir un proyecto, duplica un archivo de `proyectos/`, edítalo y copia un bloque `<article class="project">` en `index.html`.

## Opcional: vista previa al compartir el enlace

Cuando tengas la dirección final, añade dentro del `<head>` de `index.html` (cambia TU-USUARIO):

```html
<link rel="canonical" href="https://TU-USUARIO.github.io/portafolio/">
<meta property="og:url" content="https://TU-USUARIO.github.io/portafolio/">
<meta property="og:image" content="https://TU-USUARIO.github.io/portafolio/assets/img/compartir.png">
```

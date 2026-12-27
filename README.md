# Portfolio
Portfolio Profesional Manuel Peñalva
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

## Pendientes antes de enviarlo a reclutadores

Todos aparecen resaltados en amarillo en el sitio.

| Archivo | Qué completar |
|---|---|
| `index.html` | Correo; LinkedIn; periodo y tipo de interpretación; institución, programa y fechas de Marketing Digital; nivel de idiomas (opcional) |
| `proyectos/nemory-pets.html` | Público objetivo, propuesta de valor, objetivo y calendario, criterio de reparto, motivo de los canales, función y presupuesto de cada canal |
| `proyectos/amazon-fba.html` | Fechas, contexto y rol, producto, decisiones, errores, aprendizajes (costos, rentabilidad, validación), reflexiones |
| `proyectos/community-management.html` | Fecha, marca y objetivo, entregables, aprendizajes |

**Enlaces:** verifica que el artículo de Amazon FBA abra correctamente y que tu apellido esté bien escrito en la dirección (`manuelpenalvar`) y en el sitio (Peñalva).

**Imágenes:** no necesitas ninguna. Si quieres añadir capturas de tus proyectos, guárdalas en `assets/img/` (formato WebP, máximo 1600 px de ancho y unos 200 KB) e insértalas así:

```html
<img src="../assets/img/nombre.webp" alt="Descripción de la imagen" width="1600" height="900" loading="lazy">
```

No publiques material con datos de terceros ni contenido del curso que no sea tuyo.

## Cómo actualizar el contenido

1. En GitHub, abre el archivo y pulsa el icono del lápiz.
2. Busca `COMPLETAR` o `AGREGAR`.
3. Reemplaza la etiqueta **completa**, no solo el texto entre corchetes.

```html
Antes:   <span class="todo">[COMPLETAR: fechas]</span>
Después: 2023 a 2024
```

Correo (en `index.html`):

```html
<a href="mailto:tu@correo.com">tu@correo.com</a>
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

# DOVIMAR Logistics · Sitio web corporativo

Landing page de una sola página para **DOVIMAR LOGISTICS**, construida con HTML5 semántico,
Bootstrap 5 (CDN), CSS propio y JavaScript vainilla.

## Cómo verla

- Abre `index.html` directamente en el navegador, o
- levanta un servidor local con `python3 -m http.server 8000` y visita <http://localhost:8000>.

Requiere conexión a internet para cargar Bootstrap, Bootstrap Icons y las tipografías desde sus CDN.

## Estructura

```
index.html        Marcado y contenido de todas las secciones
css/styles.css    Identidad visual: paleta, tipografía y componentes
js/main.js        Cabecera al hacer scroll, cierre del menú móvil, enlace activo y año del pie
img/logo.jpeg     Logotipo (se recorta y se invierte a blanco con CSS, sin editar el archivo)
img/valores.jpeg  Referencia visual de la fila de valores (no se muestra en el sitio)
```

## Antes de publicar

- [ ] **Correo de contacto**: reemplazar `peter@admin.cl` (temporal) en `index.html`. Aparece en
      Contacto, en el pie de página y en la política de privacidad.
- [ ] **Cifras de "Por qué elegirnos"** (+10, +250, +5.000, 24/7): son referenciales; reemplazarlas
      por datos reales de la empresa.
- [ ] **Servicios**: validar con la empresa los seis servicios y sus descripciones.
- [ ] **Redes sociales**: reemplazar los `href="#"` del pie de página por las URL reales.
- [ ] **Textos legales**: el aviso legal y la política de privacidad son referenciales; deben
      validarse con asesoría legal.
- [ ] **Favicon**: agregar un isotipo cuadrado (por ejemplo `img/favicon.png`) y enlazarlo en el `<head>`.

## Personalización

- **Colores y tipografías**: variables al inicio de `css/styles.css` (`--dv-navy`, `--dv-blue`, `--dv-sky`…).
- **Foto de fondo en el hero**: ver el comentario dentro de la regla `.hero` en `css/styles.css`.

# Menú Digital QR – La Fuente del Rey

Landing de carta digital para restaurante: menú navegable por secciones (entradas, principales, sándwiches, ensaladas, bebidas, postres), optimizado para uso móvil/QR y ambientado en estilo gourmet oscuro.

## Características
- Navegación anclada y menú hamburguesa para móviles.
- Scroll suave y animaciones al entrar en vista.
- Tarjetas de platos con precios e imágenes destacadas por sección.
- Tipografía y paleta oscura para experiencia premium.
- Código ligero: HTML, CSS y JavaScript vanilla sin dependencias de build.

## Beneficios para áreas gastronómicas
- **Operación ágil**: carta siempre actualizable sin reimprimir; ideal para cambios de temporada o stock.
- **Experiencia del cliente**: accesible vía QR, lectura clara en móvil y efectos sutiles que elevan la marca.
- **Reducción de costos**: elimina impresiones recurrentes y minimiza errores de versión.
- **Velocidad de servicio**: menos tiempo entregando cartas físicas, más rotación de mesas.
- **Higiene y cumplimiento**: opción sin contacto, útil para normas sanitarias.
- **Marketing ágil**: destaca promociones o platos estrella en segundos editando el HTML.

## Estructura
```
index.html   # Carta digital con secciones
styles.css   # Estilos y layout (tema oscuro)
script.js    # Navegación móvil, scroll suave, animaciones
img/         # Imágenes de cada categoría
```

## Uso
1) Abre `index.html` en el navegador o sirve la carpeta con un servidor estático (`python -m http.server 8000`).
2) Para QR: sube la carpeta a tu hosting, toma la URL pública y genera el código QR apuntando a esa URL.
3) Edita platillos/precios en `index.html` y reemplaza imágenes en `img/` según tu oferta.

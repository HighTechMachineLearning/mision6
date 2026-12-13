# Números naturales

Aplicación en Next.js 16 para explorar las propiedades de cualquier número natural, de 0 a 2⁵³ − 1: factorización, primalidad, figurados, potencias perfectas, combinatorios y datos curiosos. Cada número tiene su propia página generada en el servidor, con un API propio (`/api/numeros/[numero]`) y un tratamiento especial para los números destacados. Interfaz minimalista en blanco y negro con acento dorado, modo oscuro persistente y todos los números enlazados entre sí.

## Uso de IA

Todo el código ha sido generado por IA: Claude, modelo Sonnet 5.5 con esfuerzo medio. El prompt original incluía:
- El enunciado y la rúbrica.
- Una descripción detallada de la aplicación que quería que hiciese.
- Una explicación de cómo hacerlo, paso a paso, para que pueda validar y guiar.
- Una lista de buenas prácticas a seguir, de HTML-CSS-JS, React, Tailwind, Next.js, y testing, cogidas de la teoría.

La aplicación la diseñé yo, no la IA.

## Autopsia

### 1. La página consume su propio API por HTTP

**Decisión:** `app/[numero]/page.js` hace `fetch` a `/api/numeros/[n]`, con la URL absoluta construida a partir de las cabeceras de la petición.

**Alternativa descartada:** llamar directamente a `calcularPropiedades` desde la página, que es más simple, más rápido y no depende de la URL ni de la red.

**Por qué:** el enunciado pide un Route Handler "consumido desde la propia app" y fetch en servidor con manejo de errores (400/422 → `notFound`, otros fallos → `error.js`). Con la llamada directa, el API existiría pero nadie lo usaría. El coste es un salto HTTP extra por petición, y que en despliegues con protección activada la petición interna podría recibir un 401.

### 2. `not-found.js` es un Client Component que vuelve a parsear la URL

**Decisión:** `notFound()` no puede transportar datos, así que `not-found.js` usa `usePathname()` y vuelve a llamar a `parseNumero` para elegir entre "dirección no válida" y "número demasiado grande". Se mantiene el 404 real.

**Alternativas descartadas:** (a) renderizar el mensaje directamente desde `page.js` sin `notFound()`, que devolvería un 200 en vez de un 404; (b) redirigir a rutas distintas con la variante en la URL, que cambiaría la dirección que ve el usuario.

**Por qué:** conserva el código de estado correcto y la URL original. A cambio, `parseNumero` se ejecuta dos veces y la página de error es cliente solo para leer la ruta.

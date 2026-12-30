# Fitness · Series a tu medida

© 2026 **Carlos Moreno Otto**. Todos los derechos reservados (ver [LICENSE](LICENSE)).

App para entrenar en el móvil flexiones, dominadas, abdominales, sentadillas y plancha con series a tu medida: una prueba de máximo decide cuántas haces, la app cuenta las repeticiones (o el tiempo), marca los descansos y lleva un calendario con tu racha y tu progreso hacia la meta. Todo se guarda en el móvil. Sigue donde lo dejó [Flexiones](https://indalo-apps.github.io/flexiones/) y trae sola sus entrenamientos.

Se publica con GitHub Pages: https://indalo-apps.github.io/fitness/

**Versión 2.0**: diseño deportivo (línea «B» del análisis de diseño de la 1.0): portada de Hoy con la ilustración del ejercicio y un solo botón principal, pictogramas, calendario con mejor racha, Progreso con récord, evolución, mejora e insignias, Ajustes con interruptores y selectores, y sesión con cuenta atrás, anillo de progreso y resumen final. En pantallas anchas, dos columnas.

**Versión 1.0**: primera versión.

## Diseño
- Negro (`#07111b`) y amarillo (`#ffc400`). **Ningún estado depende solo del color**: lo «relleno» es negro en el aspecto claro y amarillo en el oscuro (se distingue por claridad), y cada estado lleva su icono y su texto. El verde y el azul solo acompañan.
- La portada de Hoy y la sesión son siempre oscuras, como las ilustraciones.
- Ilustraciones (`img/`, 1200 × 400, WebP) y pictogramas (en `IC` y `PIC` de `app.js`): kit de diseño «Fitness B», aportado por el autor. Mantener la proporción 3:1.
- Insignias, cuenta atrás de 3 segundos y mejor racha: propios de esta app, sin fuente.

## Método y fuentes
- **Series al 75 % del máximo**, de 3 a 5, con un minuto de descanso como mucho, un día sí y otro no, y una o dos más por serie cada semana: preparación de flexiones de la [Indiana Law Enforcement Academy](https://www.in.gov/ilea/physical-fitness-standards/maximum-push-ups/).
- **Prueba de máximo, última serie al máximo y repetir lo que no se completa**: programa [Hundred Pushups](https://hundredpushups.com/), de Steve Speirs.
- **Descanso entre un día y otro**: ACSM (48 horas para el mismo grupo muscular) y NSCA (entre 1 y 3 días entre sesiones para quien empieza).
- **Propio de esta app, sin fuente**: medir el máximo sin límite de tiempo; subir cada 3 sesiones completas y bajar tras 2 sin completar; prueba cada dos semanas; el mismo método en los demás ejercicios; la racha, y las metas de fábrica, salvo las 50 flexiones. Están en las constantes del principio de `app.js`.

## Archivos
`index.html` (la página), `app.css` (estilos), `app.js` (lógica; los ejercicios están en `EJ`), `sw.js` (sin conexión), `fuentes/`, `img/` (ilustraciones), `herramientas/` (sellado e iconos) y `tests/`.

## Sacar una versión nueva
Subir `<meta name="app-version">` en `index.html`, añadir la entrada en `NOVEDADES` (`app.js`) y ejecutar `node herramientas/sellar.js`, que pone las huellas `?r=`, la caché de `sw.js` y `version.json`.

## Pruebas
```
npm i --no-save playwright axe-core
node tests/prueba.js
```
GitHub las pasa en cada cambio y solo publica la web si van bien (`.github/workflows/publicar.yml`).

## Letra
Barlow Condensed (Jeremy Tribby), licencia SIL Open Font License 1.1 (`fuentes/OFL-BarlowCondensed.txt`).

## Aviso
Es una ayuda para llevar la cuenta y puede contener errores. No es consejo médico ni sustituye a un profesional.

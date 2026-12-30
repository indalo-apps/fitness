# Fitness · Series a tu medida

© 2026 **Carlos Moreno Otto**. Todos los derechos reservados (ver [LICENSE](LICENSE)).

App para entrenar en el móvil flexiones, dominadas, abdominales, sentadillas y plancha con series a tu medida: una prueba de máximo decide cuántas haces, la app cuenta las repeticiones (o el tiempo), marca los descansos y lleva un calendario con tu racha y tu progreso hacia la meta. Todo se guarda en el móvil. Sigue donde lo dejó [Flexiones](https://indalo-apps.github.io/flexiones/) y trae sola sus entrenamientos.

Se publica con GitHub Pages: https://indalo-apps.github.io/fitness/

**Versión 1.0**: primera versión.

## Método y fuentes
- **Series al 75 % del máximo**, de 3 a 5, con un minuto de descanso como mucho, un día sí y otro no, y una o dos más por serie cada semana: preparación de flexiones de la [Indiana Law Enforcement Academy](https://www.in.gov/ilea/physical-fitness-standards/maximum-push-ups/).
- **Prueba de máximo, última serie al máximo y repetir lo que no se completa**: programa [Hundred Pushups](https://hundredpushups.com/), de Steve Speirs.
- **Descanso entre un día y otro**: ACSM (48 horas para el mismo grupo muscular) y NSCA (entre 1 y 3 días entre sesiones para quien empieza).
- **Propio de esta app, sin fuente**: medir el máximo sin límite de tiempo; subir cada 3 sesiones completas y bajar tras 2 sin completar; prueba cada dos semanas; el mismo método en los demás ejercicios; la racha, y las metas de fábrica, salvo las 50 flexiones. Están en las constantes del principio de `app.js`.

## Archivos
`index.html` (la página), `app.css` (estilos), `app.js` (lógica; los ejercicios están en `EJ`), `sw.js` (sin conexión), `fuentes/`, `herramientas/` (sellado e iconos) y `tests/`.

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

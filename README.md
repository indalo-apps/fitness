# Fitness · Series a tu medida

© 2026 **Carlos Moreno Otto**. Todos los derechos reservados (ver [LICENSE](LICENSE)).

App para entrenar en el móvil flexiones, dominadas, abdominales, sentadillas y plancha con series a tu medida: una prueba de máximo decide cuántas haces, la app cuenta las repeticiones (o el tiempo), marca los descansos y lleva un calendario con tu racha y tu progreso hacia la meta. Todo se guarda en el móvil. Sigue donde lo dejó [Flexiones](https://indalo-apps.github.io/flexiones/) y trae sola sus entrenamientos.

Se publica con GitHub Pages: https://indalo-apps.github.io/fitness/

**Versión 2.4**: programa por niveles para las flexiones, opcional: 54 sesiones fijas en tres niveles (20, 50 y 100 seguidas), con sus series, descansos y días. Se elige en Ajustes › Ejercicios › Flexiones, o en Hoy si aún no se ha empezado.

**Versión 2.3**: dominadas desde cero (la prueba admite 0 y pone un programa de negativas), series y descanso propios de cada ejercicio, subida a la medida de cada uno, plancha de menos de 7 segundos bien calculada y novedades más cortas.

**Versión 2.2**: usabilidad (los 16 puntos de la auditoría de la 2.1). Los días de descanso y al acabar lo del día, Hoy lo dice y enseña lo que toca después; cuánto falta para subir; explicación y aviso antes de la primera prueba; textos propios de cada ejercicio; el número de cada serie se escribe; la plancha, en minutos y segundos; «Guardar» siempre a la vista y con la hora en que se terminó; apuntar un día pasado y corregir lo guardado; iniciales en el calendario; Progreso más corto.

**Versión 2.1**: iconos de los ejercicios en dos tonos con el deportista de las ilustraciones, aspecto oscuro de fábrica, semana con más peso en Hoy, estado a la derecha de cada ejercicio, pestañas con línea en vez de rectángulo, calendario con vista de año, comparación entre el principio y la mejor marca, insignias en escudo, movimientos breves e icono nuevo (un brazo en negro y oro).

**Versión 2.0**: diseño deportivo (línea «B» del análisis de diseño de la 1.0): portada de Hoy con la ilustración del ejercicio y un solo botón principal, pictogramas, calendario con mejor racha, Progreso con récord, evolución, mejora e insignias, Ajustes con interruptores y selectores, y sesión con cuenta atrás, anillo de progreso y resumen final. En pantallas anchas, dos columnas.

**Versión 1.0**: primera versión.

## Diseño
- Negro (`#080f18`; superficies `#111c29` y `#1b2939`) y amarillo (`#ffca28`). **Ningún estado depende solo del color**: lo «relleno» es negro en el aspecto claro y amarillo en el oscuro (se distingue por claridad), y cada estado lleva su icono y su texto. El verde y el azul solo acompañan.
- La portada de Hoy y la sesión son siempre oscuras, como las ilustraciones.
- Ilustraciones (`img/`, 1200 × 400, WebP) e iconos de los ejercicios (`img/ic/`: dibujo en dos tonos y silueta para tamaños pequeños; `app.css` los usa como máscara y los pinta con el color del texto): kits de diseño «Fitness B» y «Fitness-Iconos», aportados por el autor. El icono de la app es del kit «Fitness-03». Los iconos de trazo están en `IC` de `app.js`, todos con el mismo grosor.
- En la vista de año, la cantidad se lee en el **tamaño** de la marca, no en el tono.
- Cada registro guarda en `a` cómo estaban las series antes (`base, bien, sobra, mal, neg, niv, ses`): borrar o corregir lo último de un ejercicio las devuelve ahí. Cambiarlas a mano en Ajustes borra esa marca.
- Insignias, cuenta atrás de 3 segundos y mejor racha: propios de esta app, sin fuente.

## Método y fuentes
- **Series al 75 % del máximo**, de 3 a 5, con un minuto de descanso como mucho, un día sí y otro no, y una o dos más por serie cada semana: preparación de flexiones de la [Indiana Law Enforcement Academy](https://www.in.gov/ilea/physical-fitness-standards/maximum-push-ups/).
- **Prueba de máximo, última serie al máximo y repetir lo que no se completa**: programa [Hundred Pushups](https://hundredpushups.com/), de Steve Speirs.
- **Descanso entre un día y otro**: ACSM (48 horas para el mismo grupo muscular) y NSCA (entre 1 y 3 días entre sesiones para quien empieza).
- **Negativas para quien no hace ninguna dominada**: series de 3, bajada de 3 a 7 segundos y un minuto o más de descanso, de la [guía de dominadas de los Marines](https://www.marines.mil/Portals/1/Docs/PullupTrainingGuide.pdf). Se guardan con `neg` (segundos de bajada) y no cuentan como dominadas en récord, meta, totales ni gráfica.
- **Programa por niveles** (`PROG`): series, descansos y días de las 54 sesiones de Runtastic Push-Ups 1.13 para Android (`FlavorConfiguration.constructStages`), aportados por el autor. Fitness no tiene relación con esa app. `niv` y `ses` guardan por dónde se va, y cada registro lleva `pg` (`[nivel, sesión]`). Propio de esta app: dos días entre niveles, repetir la sesión sin completar y el nivel propuesto según la mejor serie.
- **Propio de esta app, sin fuente**: medir el máximo sin límite de tiempo; subir cada 3 sesiones completas, o cada 5 si subir supone más de un 10 % (en flexiones, siempre 3); subir un 5 % en abdominales, sentadillas y plancha (`salto`, `hacenFalta`, `deMas`); los pasos de las negativas (3, 5 y 7 segundos); bajar tras 2 sin completar; prueba cada dos semanas; el mismo método fuera de las flexiones; la racha, y las metas de fábrica, salvo las 50 flexiones. Están en las constantes del principio de `app.js`.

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

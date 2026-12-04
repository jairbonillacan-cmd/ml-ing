# Guía de producción de contenido (ML-ING)

Cómo se escribe el contenido de ML-ING. La leen las personas y los agentes que
producen rutas. El plan de qué recursos y rutas existen está en
`docs/plan-recursos.md`; los recursos verificados, en `docs/research/`.

## 1. Qué es un tema

Cada tema tiene tres capas, y funciona solo: si todos los enlaces se caen, el
resumen y la práctica siguen valiendo.

1. **Resumen.** Síntesis propia en español: lo esencial para entender el tema y
   usarlo, sin requisitos más allá de los módulos anteriores de la ruta.
2. **Práctica.** Un ejercicio o proyecto con criterios de logro que cada persona
   puede comprobar por su cuenta.
3. **Profundizar.** Recursos verificados de universidades y autores de
   referencia, casi siempre en inglés, con el punto de entrada exacto.

La idea del proyecto: aprender lo simple primero; profundizar es opcional.

## 2. Dónde vive y cómo se organiza

- `content/rutas/<id-de-ruta>.json`: catálogo final, un archivo por ruta. El
  cargador de la app solo lee `content/rutas/*.json`, nunca subcarpetas.
- `content/_partes/<id-de-ruta>/m-<mm>.json`: una parte, es decir **un módulo**.
  Es un JSON válido según el esquema de ruta: la cabecera completa de la ruta
  (§11, idéntica en todas las partes de la misma ruta) y `modulos` con un solo
  elemento. Las partes se fusionan después en el archivo de la ruta.
- `content/_partes/<id-de-ruta>/verificaciones-m-<mm>.json`: registro de
  verificación de los enlaces de esa parte:
  `{"verificaciones": [{"url": "...", "verificadoEn": "2026-12-04", "metodo": "...", "status": "verified"}]}`
- Esquema (fuente de la verdad de los campos): `src/content/schema.ts`.
- Ejemplo de forma: `content/rutas/ruta-fundamentos-ml.json`. Es la ruta de
  ejemplo provisional; sus resúmenes son más cortos de lo que se pide aquí.

Validación de una parte (debe terminar en `Parte válida.`):

```
node scripts/validar-parte.ts content/_partes/<id-de-ruta>/m-01.json content/_partes/<id-de-ruta>/verificaciones-m-01.json
```

Sale con código 1 si hay errores. Los avisos de calidad no fallan, pero hay que
corregirlos o justificarlos en el informe.

## 3. Convenciones de ids

Los ids son la clave del progreso de cada persona: no cambian nunca.

| Qué | Forma | Ejemplo |
|---|---|---|
| Ruta | `ruta-<slug>` | `ruta-ml-ia-programadores` |
| Módulo | `modulo-<prefijo>-<mm>-<slug>` | `modulo-mlia-05-deep-learning-desde-el-codigo` |
| Tema | `tema-<prefijo>-<mm>-<nn>-<slug>` | `tema-mlia-05-03-redes-totalmente-conectadas` |

- `<mm>`: número de módulo dentro de la ruta, con dos dígitos. `<nn>`: número
  de tema dentro del módulo, con dos dígitos.
- `<prefijo>` de cada ruta: `mlia` (ML e IA para programadores), `isw`
  (Ingeniería de Software), `iacl` (IA clásica y aprendizaje por refuerzo),
  `llma` (LLMs avanzados).
- Solo minúsculas, dígitos y guiones: sin acentos, sin `ñ`, sin otro símbolo.

## 4. El resumen

Se escribe en Markdown con un subconjunto limitado, porque así lo renderiza la
app.

- Permitido: párrafos, `**negrita**`, código en línea, listas con `-`, listas
  numeradas, bloques de código con lenguaje (```` ```python ````) y, con
  moderación, subencabezados `###`.
- Prohibido: HTML, imágenes, tablas, enlaces (los enlaces van en `recursos`) y
  los encabezados `#` y `##`.
- Extensión: de 250 a 450 palabras (hasta 600 si incluye código). Párrafos de
  cuatro líneas como máximo.
- Recorrido recomendado:
  1. La idea central en el primer párrafo, sin rodeos.
  2. Cómo funciona y cómo se ve en la práctica. Un fragmento de código de 20
     líneas como máximo cuando aporta: identificadores en inglés, comentarios
     en español.
  3. Errores típicos, límites o qué sigue.
- Exactitud: se explican conceptos duraderos. Los nombres de modelos, precios y
  versiones cambian rápido: si se mencionan, llevan fecha («a fines de 2026»).
  Si no estás seguro de un dato (cifra, fecha, atribución), no lo pongas.
- Es una síntesis propia, no una copia ni una paráfrasis cercana. Las fuentes
  cuya política prohíbe usarlas con IA (regla 7 del plan, §4; por ejemplo
  CS169A de Berkeley) solo se enlazan: no sirven de base al resumen.
- Español de Latinoamérica, con «tú». La primera vez que aparece un término
  técnico, puede ir su equivalente en inglés entre paréntesis.

## 5. Ideas clave

De 4 a 6 frases cortas y autocontenidas: lo que la persona debería recordar
dentro de un año, entendible sin volver a leer el resumen.

## 6. Práctica

- `enunciado` (Markdown): qué construir o calcular, con qué datos y
  herramientas, seguido de una lista **Criterios de logro** con 3 a 5 puntos
  que la propia persona puede comprobar (por ejemplo: «el notebook corre de
  principio a fin sin intervención manual», «el informe muestra la matriz de
  confusión y el F1 sobre el conjunto de prueba»). Entre 60 y 150 palabras.
- `pasos`: de 3 a 6 pasos concretos y en orden, sin código.
- La práctica debe poder hacerse con herramientas gratuitas (Colab, un dataset
  público, la terminal). Si necesita GPU o una cuenta de pago, se dice.
- Debe producir algo: un script, un notebook, un informe, un diagrama.
- No hay ejecución de código ni corrección dentro de la app: todo es
  autoevaluable.

## 7. Recursos (profundizar)

- De 2 a 4 por tema. Salvo excepción justificada, salen de `docs/research/`.
- `roles`: `summary` (en lo que se apoya el resumen), `practice` (ejercicios),
  `depth` (profundizar).
- `entryPoints`: a dónde ir exactamente: capítulo, clase, sección. Es lo más
  útil para el lector; nunca genérico.
- `descripcion`: una línea con qué es y para qué sirve en este tema.
- `license.spdx`: copiado literal de `docs/research/` (por ejemplo `MIT`,
  `CC BY-NC 4.0`, `no declarada`). Con licencia «no declarada» o todos los
  derechos reservados, el recurso solo se enlaza.
- `idioma`: `es`, `en` u `otro`.

## 8. Verificación de enlaces (regla dura)

- Un recurso es `verified` solo si se abrió la URL durante esta sesión y
  respondió bien:

  ```
  curl -sIL --max-time 25 -o /dev/null -w "%{http_code} %{url_effective}\n" "<url>"
  ```

  HTTP 200 es verificado. Si el sitio bloquea curl (403 o 429), se prueba con
  la herramienta WebFetch; si tampoco, queda sin verificar.
- Recurso verificado: `"verification": {"status": "verified", "lastVerified": "2026-12-04"}`
  y su entrada en el registro de la parte, con la misma fecha y un `metodo`
  honesto (`"curl -L HTTP 200"`, o `"WebFetch: página cargada"` si fue así).
- Recurso sin comprobar: `"verification": {"status": "unverified"}`, sin fecha
  y sin entrada en el registro. Es aceptable: la app lo marca «Sin verificar».
- Se enlaza el sitio raíz del curso (por ejemplo `https://cs231n.github.io/`),
  no la página de un semestre, salvo que esa sea la estable.
- Nunca se inventa una URL, un título, una licencia ni un punto de entrada. Un
  recurso que no esté en `docs/research/` se verifica antes de usarse: la URL y
  la licencia en la propia página.

## 9. Minutos estimados y módulo

- `minutosEstimados`: tiempo para leer el resumen, hacer la práctica y trabajar
  los recursos con rol `summary` o `practice`. No incluye la profundización
  opcional. Múltiplos de 15.
- En la ruta piloto se reparte el presupuesto de horas de cada módulo del plan
  (§6.1) entre sus temas; los más pesados llevan más. En las demás rutas, entre
  60 y 180 minutos por tema.
- Módulo: `nombre` corto y `descripcion` de una a tres frases sobre lo que la
  persona logra al terminarlo.

## 10. Cómo trabaja un agente de contenido

1. Leer esta guía, `src/content/schema.ts`, la ruta de ejemplo y el plan: §4
   (licencias), §5 (recursos) y los módulos asignados en §6.
2. `docs/research/` tiene unas 2 700 líneas: no se lee entero. Se localizan los
   registros con `grep -n -i "<nombre del recurso>" docs/research/*.md` y se
   leen esas partes.
3. Decidir la lista de temas (títulos e ids) antes de escribir.
4. Escribir un archivo JSON por módulo: JSON válido, sin comentarios ni comas
   finales; comillas y barras invertidas escapadas dentro de los textos.
5. Verificar las URL (§8) y escribir el registro de la parte.
6. Validar con `scripts/validar-parte.ts` y corregir errores y avisos.
7. Informar: temas por módulo (id, título, minutos), recursos usados, recursos
   sin verificar y por qué, y los puntos dudosos que conviene que revise una
   persona.

Un agente de contenido solo escribe dentro de su carpeta
`content/_partes/<id-de-ruta>/`. No toca `content/rutas/`, `content/areas.json`,
`content/verificacion-enlaces.json`, `src/`, `docs/` ni `scripts/`.

## 11. Cabeceras de las rutas

Cada parte repite la cabecera de su ruta tal cual, y añade su módulo en
`modulos`.

**A. `ruta-ml-ia-programadores` (prefijo `mlia`)**

```json
{
  "id": "ruta-ml-ia-programadores",
  "nombre": "ML e IA para programadores",
  "descripcion": "De «sé programar» a «construyo y pongo en producción un sistema con machine learning»: intuiciones, matemáticas justas, ML clásico, deep learning desde el código, modelos de lenguaje, aplicaciones con LLMs, agentes y puesta en producción.",
  "publico": "Personas que ya programan en algún lenguaje y quieren trabajar con machine learning e IA; los ejemplos usan Python.",
  "requisitos": [
    "Programar con soltura en algún lenguaje (idealmente Python básico)",
    "Matemáticas de secundaria: álgebra y funciones; el resto se aprende en la ruta"
  ],
  "modulos": []
}
```

**B. `ruta-ingenieria-software` (prefijo `isw`)**

```json
{
  "id": "ruta-ingenieria-software",
  "nombre": "Ingeniería de Software",
  "descripcion": "Para subir de nivel en el oficio, con o sin ML: herramientas, diseño y calidad de código, pruebas, desarrollo web, bases de datos, arquitectura de sistemas, sistemas operativos y redes, sistemas distribuidos, seguridad, cómputo paralelo y GPU, y diseño de software con IA.",
  "publico": "Personas que ya programan y quieren las bases de ingeniería de software que enseñan las universidades de referencia.",
  "requisitos": [
    "Programar con soltura en algún lenguaje",
    "Ganas de leer código y de construir sistemas completos"
  ],
  "modulos": []
}
```

**C. `ruta-ia-clasica-refuerzo` (prefijo `iacl`)**

```json
{
  "id": "ruta-ia-clasica-refuerzo",
  "nombre": "IA clásica y aprendizaje por refuerzo",
  "descripcion": "Las bases clásicas de la inteligencia artificial antes de los LLMs: búsqueda y juegos, conocimiento e incertidumbre, aprendizaje por refuerzo y RL profundo, incluido el post-training con refuerzo que usan los modelos actuales.",
  "publico": "Personas que ya programan y quieren entender la IA clásica y el aprendizaje por refuerzo desde los cimientos.",
  "requisitos": [
    "Programar con soltura (Python para las prácticas)",
    "Álgebra lineal y probabilidad básicas"
  ],
  "modulos": []
}
```

**D. `ruta-llms-avanzados` (prefijo `llma`)**

```json
{
  "id": "ruta-llms-avanzados",
  "nombre": "LLMs avanzados: construir y entrenar modelos",
  "descripcion": "Continuación de la ruta ML e IA para programadores para quien quiere llegar al fondo: construir un LLM completo, sistemas de deep learning, NLP avanzado, razonamiento y post-training, la frontera de la investigación y eficiencia en inferencia.",
  "publico": "Personas que terminaron la ruta ML e IA para programadores, o tienen el equivalente, y quieren entrenar y optimizar modelos de lenguaje a fondo.",
  "requisitos": [
    "El contenido de la ruta ML e IA para programadores o equivalente: PyTorch, entrenamiento, tokenización y Transformers",
    "Acceso a GPU para las prácticas avanzadas"
  ],
  "modulos": []
}
```

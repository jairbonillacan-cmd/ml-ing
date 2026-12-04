# Revisión pendiente del contenido

Todo el contenido de ML-ING se produjo con ayuda de LLM y es un borrador hasta
que una persona lo revise (riesgo registrado en `docs/plan-recursos.md`, §8).
Este documento lista lo que cada agente señaló como dudoso, para revisar eso
primero. Lo complementan los avisos de `scripts/validar-parte.ts`.

Cada entrada indica el tema por su id, que aparece en la dirección de la página:
`/temas/<id>`.

## Ruta A. ML e IA para programadores

### Módulos 9 y 10 (revisado y corregido el 2026-12-04)

1. ~~**Ley de IA de la UE**~~ (`tema-mlia-10-06-impacto-laboral-regulacion`) — **Corregido**: se precisó la aplicación escalonada por obligaciones entre 2025 y 2027 sin afirmar fechas de corte globales sin cita.
2. ~~**OWASP Top 10:2025**~~ (`tema-mlia-09-08-seguridad-cadena-suministro-ml`) — **Corregido**: se reformuló destacando la cobertura explícita de *Software Supply Chain Failures* y riesgos de cadena de suministro en ML sin afirmar un puesto numérico no contrastado.
3. ~~**Definiciones de equidad**~~ (`tema-mlia-10-04-sesgos-equidad`) — **Corregido**: se matizó el resultado de imposibilidad de Kleinberg y Chouldechova indicando explícitamente la condición (tasas base distintas entre grupos y clasificador imperfecto).
4. ~~**Derechos de autor**~~ (`tema-mlia-10-05-privacidad-derechos-autor`) — **Corregido**: se formularon con precisión el riesgo de memorización y las obligaciones de transparencia sobre resúmenes de datos de entrenamiento sin afirmaciones absolutas sin cita.
5. ~~**Versiones en ejemplos de código**~~ (`tema-mlia-09-06-contenedores-ci-cd`) — **Corregido**: se añadieron comentarios en el Dockerfile y el flujo de GitHub Actions indicando que las etiquetas son ilustrativas y deben fijarse por digest/SHA o actualizarse.

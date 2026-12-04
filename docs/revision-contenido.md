# Revisión pendiente del contenido

Todo el contenido de ML-ING se produjo con ayuda de LLM y es un borrador hasta
que una persona lo revise (riesgo registrado en `docs/plan-recursos.md`, §8).
Este documento lista lo que cada agente señaló como dudoso, para revisar eso
primero. Lo complementan los avisos de `scripts/validar-parte.ts`.

Cada entrada indica el tema por su id, que aparece en la dirección de la página:
`/temas/<id>`.

## Ruta A. ML e IA para programadores

### Módulos 9 y 10 (agente terminado el 2026-12-04)

1. **Ley de IA de la UE** (`tema-mlia-10-06-impacto-laboral-regulacion`). Dice
   que fue aprobada en 2024 y que «a fines de 2026, las obligaciones principales
   ya aplican». Confirmar el calendario escalonado contra la fuente oficial.
2. **OWASP Top 10:2025** (`tema-mlia-09-08-seguridad-cadena-suministro-ml`).
   Afirma que la cadena de suministro entró «al tercer puesto» (A03). Confirmar
   contra la página de OWASP.
3. **Definiciones de equidad** (`tema-mlia-10-04-sesgos-equidad`). Afirma que
   paridad demográfica, igualdad de oportunidad y calibración no pueden
   garantizarse a la vez salvo en casos ideales. Es el resultado de imposibilidad
   de Kleinberg y Chouldechova: correcto, pero conviene matizar.
4. **Derechos de autor** (`tema-mlia-10-05-privacidad-derechos-autor`). «Los LLM
   reproducen fragmentos literales» y «la UE exige transparencia sobre los datos
   de entrenamiento» van sin cita. Fijar la referencia si se quiere citar.
5. **Versiones en ejemplos de código** (módulo 9). `actions/checkout@v4`,
   `setup-python@v5` y `python:3.12-slim` son ilustrativos y envejecen rápido.

# Recursos verificados — Fundamentos
_Fecha: 2026-12-04. Investigación para el plan de recursos de ML-ING._

## Resumen

**40 verificados / 1 parcial (no verificado del todo) / 0 descartados.** Todas las verificaciones se hicieron el 2026-12-04 contra fuentes primarias (sitios oficiales de universidades, autores, repositorios oficiales y documentación de proyectos), abriendo cada URL.

- Los 9 cursos de MIT OpenCourseWare verificados (álgebra lineal, cálculo, probabilidad, estadística) están activos y publicados bajo CC BY-NC-SA 4.0. El código «6.4310» **no existe en OCW** (404 en todas las variantes probadas): la materia vive como 6.041 (Fall 2010), 6.041SC (Fall 2013) y el complemento RES.6-012 (Spring 2018).
- *Linear Algebra Done Right* (Axler), 4.ª edición (2023), es **open access en Springer** bajo CC BY-NC 4.0: libro de teoría de prestigio descargable gratis.
- *Book of Proof* (Hammack) **cambió de URL oficial** (VCU retiró las páginas personales): ahora vive en richardhammack.github.io, con revisión 3.4 (feb. 2025) y licencia CC BY-NC-ND 4.0.
- *An Introduction to Statistical Learning* ya tiene edición con **Python (ISLP, 2023)** con laboratorios; los tres PDF (R 2013, R 2021, Python 2023) se descargan gratis desde statlearning.com.
- *The Missing Semester* (MIT) renovó su oferta: **edición 2026** con clases nuevas (Agentic Coding, Packaging and Shipping Code, Code Quality) además del clásico de shell/Git; CC BY-NC-SA.
- Google *Machine Learning Crash Course* está **renovado** con módulos nuevos marcados «New» («Intro to Large Language Models», «AutoML»); términos estándar de Google for Developers (contenido CC BY 4.0, código Apache 2.0).
- Recursos nuevos más prometedores: **Dive into Deep Learning** (d2l.ai, 2.ª ed. en curso, CC BY-SA 4.0, ~500 universidades), **Neural Networks: Zero to Hero** (Karpathy, código MIT), **Learn PyTorch for Deep Learning** (learnpytorch.io, MIT), **Learning Data Science** (learningds.org, 2023, CC BY-NC-ND 4.0) y **Scientific Python Lectures** (2025, CC BY 4.0).
- *MLU-Explain* (Amazon MLU) mantiene 14 artículos interactivos; su repo oficial es ahora `aws-samples/aws-mlu-explain` (CC BY-SA 4.0); la ruta antes citada `amazon-science/mlu-explain` devuelve 404.
- Vacío notable: casi no hay materiales abiertos y verificables de matemáticas para ML **en español**; Seeing Theory (con versión en español) es la excepción interactiva.

## Criterios

Para ordenar y valorar se usaron estos criterios, todos comprobables en la fuente primaria:

1. **Prestigio verificable**: quién lo imparte o escribe (institución/autor identificable), adopción documentada (p. ej., lista de universidades que usan d2l.ai, aprobación AIM de Book of Proof).
2. **Acceso abierto**: materiales completos consultables sin pagar; se distingue «gratuito sin registro» de «gratuito con registro».
3. **Vigencia**: edición o actualización reciente (año de la última edición/impresión o actividad del repositorio), y estado HTTP 200 del sitio el día de verificación.
4. **Enfoque práctico**: incluye ejercicios, laboratorios, notebooks o proyectos, no solo teoría.
5. **Apto para programadores**: el material conecta rápido con código (Python/NumPy) o con la práctica de ingeniería, clave para el público del piloto (personas que ya saben programar).
6. **Licencia clara**: existencia de declaración de licencia o términos citable con URL (no se dedujo ninguna).

## Recursos verificados

Ordenados de más a menos valiosos para una ruta dirigida a programadores que entran a ML e IA.

### Mathematics for Machine Learning
- **Institución o autor**: Marc Peter Deisenroth (UCL), A. Aldo Faisal (Imperial College), Cheng Soon Ong; libro publicado por Cambridge University Press.
- **URL**: https://mml-book.github.io/ — verificada 2026-12-04 (WebFetch). Repo oficial: https://github.com/mml-book/mml-book.github.io — verificada 2026-12-04 (GitHub API, último push 2025-03-13).
- **Tipo**: libro abierto + notebooks de acompañamiento.
- **Cubre**: fundamentos de matemáticas para ML: álgebra lineal, geometría analítica, dependencias lineales, matriz decompositions, cálculo vectorial, probabilidad, optimización; y una segunda parte con ejemplos (regresión lineal, PCA, GMM, SVM).
- **Prerrequisitos**: no constan en la página; la parte matemática es autónoma y va de cero a nivel intermedio.
- **Acceso**: gratuito sin registro (PDF libre; libro físico de pago).
- **Licencia o términos** (con URL): **no encontrado**. La página solo dice «We will keep PDFs of this book freely available» y muestra «Copyright 2020»; el repo oficial no tiene archivo LICENSE (GitHub API: license null).
- **Última edición o actualización**: libro publicado abril 2020 (CUP); PDF «actualizado» continuo con correcciones; repo con actividad hasta 2025-03-13 (notebooks de regresión lineal, PCA y GMM con soluciones; SVM «work in progress»).
- **Por qué cuenta**: de tres investigadores de Imperial College/UCL; es la referencia estándar de «matemáticas para ML» con papel editorial (CUP) y miles de citas; pensado exactamente para el perfil de ML-ING (programadores que necesitan el puente matemático).
- **Uso propuesto**: fuente para resúmenes + profundizar; los notebooks sirven de práctica ligera.
- **Puntos de entrada**: capítulos 2–5 (álgebra lineal y decompositions), capítulo 6 (cálculo vectorial), capítulos 8–9 (probabilidad y optimización continua); notebooks del repo para regresión lineal y PCA.

### Interactive Linear Algebra
- **Institución o autor**: Dan Margalit y Joseph Rabinoff, School of Mathematics, Georgia Institute of Technology.
- **URL**: https://textbooks.math.gatech.edu/ila/ — verificada 2026-12-04 (WebFetch).
- **Tipo**: libro interactivo (figuras manipulables en el navegador) + PDF descargable.
- **Cubre**: sistemas de ecuaciones lineales (álgebra y geometría), transformaciones lineales y álgebra matricial, determinantes, eigenvalues y eigenvectors, ortogonalidad; apéndice de números complejos y soluciones seleccionadas.
- **Prerrequisitos**: no constan en la página; arranca desde sistemas de ecuaciones.
- **Acceso**: gratuito sin registro.
- **Licencia o términos** (con URL): GNU Free Documentation License (GFDL) — sección «GNU Free Documentation License» enlazada desde el índice del libro (appendix-gfdl.html en el mismo sitio).
- **Última edición o actualización**: portada fechada «June 3, 2019» (sin ediciones posteriores visibles en la portada).
- **Por qué cuenta**: libro oficial de curso de Georgia Tech, con calidad de diseño inusual en libros abiertos; su carácter interactivo lo hace ideal para una web app de aprendizaje.
- **Uso propuesto**: fuente para resúmenes + práctica (los ejercicios incluidos por sección); el mejor sustituto «moderno» de un curso presencial de álgebra lineal.
- **Puntos de entrada**: capítulo 1 (sistemas: álgebra y geometría) y capítulo 3 (transformaciones y matrices) son los más útiles para ML; sección de eigenvalues (capítulo 5) antes de PCA/SVD.

### 3Blue1Brown — Essence of Linear Algebra
- **Institución o autor**: Grant Sanderson (3Blue1Brown).
- **URL**: https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab — verificada 2026-12-04 (título «Essence of linear algebra» confirmado en la página de YouTube).
- **Tipo**: curso con video (serie corta de ~16 capítulos en YouTube).
- **Cubre**: intuición geométrica/visual del álgebra lineal: vectores, transformaciones lineales, determinantes, cambio de base, dot products, cross products, eigenvectors.
- **Prerrequisitos**: ninguno declarado; serie de entrada.
- **Acceso**: gratuito sin registro (YouTube); sitio del autor con páginas de lección: https://www.3blue1brown.com/ (verificada 2026-12-04; © 2026 Grant Sanderson).
- **Licencia o términos** (con URL): **no encontrado** — sin licencia abierta declarada en el sitio ni en YouTube; videos bajo copyright del autor (el pie del sitio solo muestra «© 2026 Grant Sanderson»).
- **Última edición o actualización**: serie publicada 2016 (la clásica); sigue disponible; el sitio del autor está activo (2026).
- **Por qué cuenta**: la referencia visual de facto para álgebra lineal; usada como material complementario en cursos universitarios de todo el mundo; canal con millones de suscriptores.
- **Uso propuesto**: fuente para resúmenes (intuición previa a la teoría formal).
- **Puntos de entrada**: capítulos 1–4 (vectores, combinaciones lineales, transformaciones, multiplicación matricial) y capítulo de «Eigenvectors and eigenvalues».

### 3Blue1Brown — Essence of Calculus
- **Institución o autor**: Grant Sanderson (3Blue1Brown).
- **URL**: https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr — verificada 2026-12-04 (título «Essence of calculus» confirmado en la página de YouTube).
- **Tipo**: curso con video (serie de ~12 capítulos en YouTube).
- **Cubre**: intuición de derivadas e integrales, reglas de derivación, números e y exponenciales, aproximaciones de Taylor, el teorema fundamental del cálculo; conexión natural con gradientes y backpropagation.
- **Prerrequisitos**: ninguno declarado; serie de entrada.
- **Acceso**: gratuito sin registro.
- **Licencia o términos** (con URL): **no encontrado** (igual que la serie de álgebra lineal; sin licencia abierta declarada).
- **Última edición o actualización**: serie publicada 2017–2018; sigue disponible en el canal activo del autor.
- **Por qué cuenta**: estándar visual para ganar intuición de cálculo; el autor es reconocido y el material se usa como complemento en universidades y bootcamps.
- **Uso propuesto**: fuente para resúmenes (intuición previa a cálculo/optimización).
- **Puntos de entrada**: capítulo 1 («The essence of calculus»), capítulo de «Derivatives, chains, vectors» y de Taylor series (útil para entender optimización en ML).

### MIT OpenCourseWare — 18.06 Linear Algebra (Gilbert Strang)
- **Institución o autor**: MIT, Prof. Gilbert Strang.
- **URL**: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/ — verificada 2026-12-04 (WebFetch).
- **Tipo**: curso con video (34 clases grabadas) + problem sets y exámenes con soluciones.
- **Cubre**: sistemas de ecuaciones, vector spaces, determinants, eigenvalues, similarity, positive definite matrices (lista oficial del curso); SVD y least squares incluidos en el temario clásico del curso.
- **Prerrequisitos**: no constan en la página.
- **Acceso**: gratuito sin registro.
- **Licencia o términos** (con URL): CC BY-NC-SA 4.0 — pie de la página de OCW con enlace a https://creativecommons.org/licenses/by-nc-sa/4.0/; términos generales en https://ocw.mit.edu/pages/privacy-and-terms-of-use/.
- **Última edición o actualización**: versión Spring 2010 es la vigente en OCW (Strang se retiró en 2023; OCW enlaza una «Final 18.06 Lecture 2023» como recurso adicional, no como nueva edición).
- **Por qué cuenta**: el curso de álgebra lineal más famoso del mundo; Strang es autor del libro de texto de referencia (Introduction to Linear Algebra); usado durante décadas como estándar.
- **Uso propuesto**: profundizar (para quien quiera la versión completa con clase magistral).
- **Puntos de entrada**: conferencias sobre «Four fundamental subspaces», least squares y eigenvalues/SVD.

### MIT OpenCourseWare — 18.06SC Linear Algebra (Fall 2011)
- **Institución o autor**: MIT, Prof. Gilbert Strang.
- **URL**: https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/ — verificada 2026-12-04 (WebFetch).
- **Tipo**: curso con video organizado por unidades («scholar» version): conceptos, problemas resueltos, recitations, exámenes.
- **Cubre**: mismo temario que 18.06 (Ax = b y los cuatro subespacios, least squares, determinants, eigenvalues, positive definite matrices y aplicaciones).
- **Prerrequisitos**: no constan en la página.
- **Acceso**: gratuito sin registro.
- **Licencia o términos** (con URL): CC BY-NC-SA 4.0 (pie de OCW, https://creativecommons.org/licenses/by-nc-sa/4.0/).
- **Última edición o actualización**: Fall 2011 (versión vigente en OCW).
- **Por qué cuenta**: la versión «scholar» añade la estructura de estudio guiado (videos de resolución de problemas de Strang y recitations) sobre el clásico de 18.06.
- **Uso propuesto**: profundizar + práctica (los «problem sessions» resueltas son oro para autoestudio).
- **Puntos de entrada**: unidades 1–2 (Ax = b, four subspaces, least squares) y la unidad de eigenvalues.

### Introduction to Probability (RES.6-012) y 6.041SC Probabilistic Systems Analysis and Applied Probability (MIT)
- **Institución o autor**: MIT, Prof. John Tsitsiklis (y Prof. Patrick Jaillet en RES.6-012).
- **URL**: https://ocw.mit.edu/courses/res-6-012-introduction-to-probability-spring-2018/ — verificada 2026-12-04 (WebFetch); https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/ — verificada 2026-12-04 (WebFetch); https://ocw.mit.edu/courses/6-041-probabilistic-systems-analysis-and-applied-probability-fall-2010/ — verificada 2026-12-04 (HTTP 200, versión con video lecturas completas).
- **Tipo**: curso con video (clases cortas en RES.6-012; clases completas en 6.041) + notas y problem sets con soluciones (6.041SC).
- **Cubre**: modelos de probabilidad, variables aleatorias discretas y continuas, procesos aleatorios, leyes de los grandes números, inferencia (4 unidades en 6.041SC); RES.6-012 cubre lo mismo «con algo más de detalle» según OCW.
- **Prerrequisitos**: no constan en la página.
- **Acceso**: gratuito sin registro.
- **Licencia o términos** (con URL): CC BY-NC-SA 4.0 (pie de OCW, https://creativecommons.org/licenses/by-nc-sa/4.0/).
- **Última edición o actualización**: 6.041 (Fall 2010), 6.041SC (Fall 2013), RES.6-012 (Spring 2018); son las versiones vigentes en OCW. El código «6.4310» (numeración actual de MIT) no aparece en OCW (ver sección de movimientos).
- **Por qué cuenta**: Tsitsiklis es autor del libro de texto clásico *Introduction to Probability* (Tsitsiklis & Bertsekas); la materia 6.041 es legendaria en MIT; materiales completos con soluciones.
- **Uso propuesto**: curso principal de probabilidad (videos de RES.6-012 como lecciones cortas; 6.041SC para ejercicios resueltos).
- **Puntos de entrada**: unidad 1 de 6.041SC («Probability models and discrete random variables»); en RES.6-012, la parte «The fundamentals».

### 18.600 Probability and Random Variables (MIT)
- **Institución o autor**: MIT (Departamento de Matemáticas), Prof. Scott Sheffield.
- **URL**: https://ocw.mit.edu/courses/18-600-probability-and-random-variables-fall-2019/ — verificada 2026-12-04 (WebFetch).
- **Tipo**: notas de clase + problem sets y exámenes con soluciones (sin video de clases).
- **Cubre**: funciones de distribución; distribuciones binomial, geométrica, hipergeométrica, Poisson, uniforme, exponencial, normal, gamma y beta; probabilidad condicional; teorema de Bayes; distribuciones conjuntas; desigualdad de Chebyshev; ley de los grandes números; teorema central del límite.
- **Prerrequisitos**: no constan en la página (el temario usa cálculo).
- **Acceso**: gratuito sin registro.
- **Licencia o términos** (con URL): CC BY-NC-SA 4.0 (pie de OCW, https://creativecommons.org/licenses/by-nc-sa/4.0/).
- **Última edición o actualización**: Fall 2019 (versión vigente en OCW).
- **Por qué cuenta**: alternativa más «matemática» y compacta que 6.041 para cubrir probabilidad con material de examen completo; del departamento de matemáticas de MIT.
- **Uso propuesto**: profundizar o como fuente de ejercicios con soluciones.
- **Puntos de entrada**: problem sets y exámenes con soluciones (material más reutilizable para práctica).

### 18.650 Statistics for Applications (MIT)
- **Institución o autor**: MIT (Departamento de Matemáticas), Prof. Philippe Rigollet.
- **URL**: https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/ — verificada 2026-12-04 (WebFetch).
- **Tipo**: curso con video + notas y exámenes con soluciones.
- **Cubre**: «foundations teóricas de métodos estadísticos» (descripción oficial): estimación, tests, regresión, regresión no paramétrica.
- **Prerrequisitos**: no constan en la página (asume probabilidad a nivel 18.600/6.041).
- **Acceso**: gratuito sin registro.
- **Licencia o términos** (con URL): CC BY-NC-SA 4.0 (pie de OCW, https://creativecommons.org/licenses/by-nc-sa/4.0/).
- **Última edición o actualización**: Fall 2016 (versión vigente en OCW; existe también Spring 2015).
- **Por qué cuenta**: Rigollet es un estadístico de primer nivel (MIT); es la materia estándar de estadística aplicada de MIT con videos completos.
- **Uso propuesto**: profundizar en estadística después de probabilidad.
- **Puntos de entrada**: lecciones sobre estimación puntual (moment method, MLE) y regresión lineal.

### An Introduction to Statistical Learning (ISL / ISLP)
- **Institución o autor**: Gareth James, Daniela Witten, Trevor Hastie, Robert Tibshirani; Jonathan Taylor se añade en la edición con Python. Stanford/USC.
- **URL**: https://www.statlearning.com/ — verificada 2026-12-04 (WebFetch).
- **Tipo**: libro abierto (PDF gratuito) con laboratorios al final de cada capítulo (en R o en Python).
- **Cubre**: estadística aplicada al ML: regresión, clasificación, resampling (cross-validation, bootstrap), regularización (Ridge/Lasso), modelos lineales/no lineales, árboles, SVM, deep learning (edición 2021+).
- **Prerrequisitos**: no constan en el sitio; pensado para un público amplio con nociones básicas de estadística.
- **Acceso**: gratuito sin registro (PDFs de las tres ediciones descargables; ejemplares físicos de Springer/Amazon de pago).
- **Licencia o términos** (con URL): **no encontrado** — la página no declara licencia para los PDFs; solo muestra «© 2021-2023 An Introduction to Statistical Learning. All Rights Reserved.».
- **Última edición o actualización**: 3 ediciones listadas: ISL con R (2013), ISL con R 2.ª ed. (2021, PDF corregido junio 2023), **ISL with Applications in Python (ISLP, 2023)**; el sitio mantiene páginas de erratas y foro.
- **Por qué cuenta**: libro de texto universitario estándar para el «primer curso serio» de ML estadístico; los laboratorios en Python son ideales para programadores; de Hastie y Tibshirani (autores también de *The Elements of Statistical Learning*).
- **Uso propuesto**: libro central de la ruta: resúmenes + práctica (labs Python) + profundizar.
- **Puntos de entrada**: capítulos 2–4 (fundamentos, regresión, clasificación) y labs Python de los capítulos 6 (regularización) y 8 (árboles).

### The Elements of Statistical Learning (ESL)
- **Institución o autor**: Trevor Hastie, Robert Tibshirani, Jerome Friedman (Stanford).
- **URL**: https://hastie.su.domains/ElemStatLearn/ — verificada 2026-12-04 (curl; el sitio usa frames: contenido en main.html y download.html del mismo dominio).
- **Tipo**: libro (PDF gratuito alojado por los autores).
- **Cubre**: la referencia profunda de ML estadístico: regresión, clasificación, regularización, kernel methods, árboles, boosting, redes, SVM, etc.
- **Prerrequisitos**: nivel matemático fuerte (el sitio no lo declara).
- **Acceso**: gratuito sin registro (PDF); edición física de Springer de pago.
- **Licencia o términos** (con URL): sin licencia abierta; el sitio declara en https://hastie.su.domains/ElemStatLearn/download.html: «Copyright in this book is held by Springer Science+Business Media, LLC, who has agreed to allow us to keep the book available on the web.»
- **Última edición o actualización**: 2.ª edición (feb. 2009); PDF de la «12th printing with corrections, Jan 2017» (último enlace de descarga activo). Nota del sitio (desde 2022): las referencias internas a www-stat.stanford.edu/ElemStatLearn deben cambiarse a hastie.su.domains/ElemStatLearn.
- **Por qué cuenta**: el libro de referencia académico del ML estadístico moderno; citado en la literatura durante décadas; gratis con permiso explícito del editor.
- **Uso propuesto**: profundizar (no como primer contacto).
- **Puntos de entrada**: capítulos 2–3 (overview y métodos lineales) para reforzar lo aprendido en ISLP.

### Seeing Theory
- **Institución o autor**: Brown University (creado por Daniel Kunin como estudiante de Brown; equipo: Daniel Kunin, Jingru Guo, Tyler Dae Devlin, Daniel Xiang).
- **URL**: https://seeing-theory.brown.edu/ — verificada 2026-12-04 (WebFetch). El sitio se presenta «archived for reference».
- **Tipo**: interactivo (visualizaciones interactivas con D3.js).
- **Cubre**: probabilidad básica, probabilidad compuesta (set theory, counting, condicional), distribuciones, inferencia frecuentista (estimación, bootstrap), inferencia bayesiana, regresión (OLS, ANOVA).
- **Prerrequisitos**: ninguno declarado.
- **Acceso**: gratuito sin registro.
- **Licencia o términos** (con URL): el sitio no declara licencia; el repositorio oficial https://github.com/seeingtheory/Seeing-Theory tiene licencia **Apache License 2.0** (GitHub API, verificada 2026-12-04).
- **Última edición o actualización**: sitio archivado como referencia; repo con último push 2023-09-25.
- **Por qué cuenta**: premiado y muy citado como ejemplo de enseñanza interactiva de probabilidad/estadística; originado en Brown University.
- **Uso propuesto**: fuente para resúmenes interactivos (perfecto para el enfoque «resumen breve y práctico» de ML-ING).
- **Puntos de entrada**: capítulos «Basic Probability» y «Probability Distributions»; incluye **versión en español** (selector EN/中文/Español en el propio sitio).

### MIT OpenCourseWare — 18.01SC y 18.02SC (cálculo)
- **Institución o autor**: MIT; 18.01SC con Prof. David Jerison; 18.02SC con Prof. Denis Auroux.
- **URL**: https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/ — verificada 2026-12-04 (WebFetch); https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/ — verificada 2026-12-04 (WebFetch).
- **Tipo**: cursos con video + problem sets, exámenes con soluciones y «Mathlets» (applets interactivos).
- **Cubre**: 18.01SC: derivadas, aplicaciones, integral definida, técnicas de integración, series e infinite series (Taylor). 18.02SC: vectores y matrices, derivadas parciales, integrales dobles/triples, integrales de línea y superficie, teoremas de Green, divergencia y Stokes.
- **Prerrequisitos**: no constan en las páginas.
- **Acceso**: gratuito sin registro.
- **Licencia o términos** (con URL): CC BY-NC-SA 4.0 (pie de OCW, https://creativecommons.org/licenses/by-nc-sa/4.0/).
- **Última edición o actualización**: Fall 2010 ambas (versiones vigentes en OCW).
- **Por qué cuenta**: cursos completos de cálculo de MIT con estructura «scholar» guiada; para el público de ML-ING sirven sobre todo como referencia de repaso selectivo.
- **Uso propuesto**: repaso/práctica por temas (no recomendable como lectura lineal completa para programadores).
- **Puntos de entrada**: en 18.01SC, la parte de Taylor series; en 18.02SC, la unidad 1 (vectores y matrices) y las derivadas parciales (gradient); el resto según necesidad.

### Linear Algebra Done Right (4.ª edición, open access)
- **Institución o autor**: Sheldon Axler (San Francisco State University); Springer.
- **URL**: https://link.springer.com/book/10.1007/978-3-031-41026-0 — verificada 2026-12-04 (curl; la página declara «This book is open access, meaning free unlimited access to the eBook», edición Fourth, Springer Cham, 2023, ISBNs 978-3-031-41025-3 / eBook 978-3-031-41026-0).
- **Tipo**: libro open access (PDF/ePub gratuito en Springer).
- **Cubre**: álgebra lineal teórica rigurosa: espacios vectoriales, operadores lineales, polinomios, eigenvalues/eigenvectors, producto interno, operadores sobre espacios con producto interno.
- **Prerrequisitos**: madurez matemática con demostraciones (no constan en la página).
- **Acceso**: gratuito sin registro (eBook); edición impresa de pago.
- **Licencia o términos** (con URL): CC BY-NC 4.0 — declarado a nivel de capítulos: «licensed under the terms of the Creative Commons Attribution-NonCommercial 4.0 International License», https://creativecommons.org/licenses/by-nc/4.0/ (verificado en la página del capítulo 1, https://link.springer.com/chapter/10.1007/978-3-031-41026-0_1).
- **Última edición o actualización**: 4.ª edición, 2023 (la primera open access).
- **Por qué cuenta**: el libro de álgebra lineal teórica más adoptado de las últimas décadas; que su 4.ª edición sea open access lo hace uniquely útil como referencia seria y gratuita.
- **Uso propuesto**: profundizar (referencia de teoría; no como primer contacto).
- **Puntos de entrada**: capítulos 3 (Linear Maps) y 5 (Eigenvalues, Eigenvectors, and Invariant Subspaces).

### The Missing Semester of Your CS Education (MIT)
- **Institución o autor**: MIT (Anish Athalye, Jon Gjengset, Jose Javier Gonzalez Ortiz; apoyo de SIPB y MIT Open Learning).
- **URL**: https://missing.csail.mit.edu/ — verificada 2026-12-04 (WebFetch; edición 2026 activa).
- **Tipo**: taller/curso con video + notas escritas por clase.
- **Cubre** (edición 2026): shell y línea de comandos, entorno de desarrollo, debugging y profiling, version control (Git), packaging y shipping code, agentic coding, code quality; clases históricas adicionales (data wrangling, seguridad, backups, automatización).
- **Prerrequisitos**: ninguno declarado; pensado para estudiantes de CS.
- **Acceso**: gratuito sin registro (notas abiertas; videos en playlists públicas de YouTube de las ediciones 2019/2020/2026).
- **Licencia o términos** (con URL): «Licensed under CC BY-NC-SA» (pie del sitio; sin URL CC específica en el texto).
- **Última edición o actualización**: edición 2026 (IAP enero 2026, clases del 12 al 23 de enero).
- **Por qué cuenta**: MIT CSAIL; cubre exactamente el «entorno de trabajo» que ML-ING necesita para la unidad de Python/herramientas; renovado en 2026 con clases sobre agentes de código.
- **Uso propuesto**: taller del módulo «entorno de trabajo» (shell, Git, debugging) + fuente para resúmenes.
- **Puntos de entrada**: «Course Overview + Introduction to the Shell», «Version Control and Git», «Debugging and Profiling», «Packaging and Shipping Code».

### CS50's Introduction to Programming with Python (CS50P)
- **Institución o autor**: Harvard University, Prof. David J. Malan.
- **URL**: https://cs50.harvard.edu/python/ — verificada 2026-12-04 (WebFetch). Página de licencia: https://cs50.harvard.edu/python/license/ — verificada 2026-12-04.
- **Tipo**: curso con video + problem sets (10 semanas) con proyecto final.
- **Cubre**: funciones, variables, condicionales, loops, exceptions, libraries, unit tests, file I/O, regular expressions, programación orientada a objetos.
- **Prerrequisitos**: no se declaran; el curso se presenta como introductorio.
- **Acceso**: gratuito sin registro (edX solo si se quiere feedback/certificado verificado de pago).
- **Licencia o términos** (con URL): CC BY-NC-SA 4.0 (https://cs50.harvard.edu/python/license/).
- **Última edición o actualización**: el sitio no muestra año/edición visible; página activa en 2026 (CS50 se actualiza cada año académico; edición concreta «no confirmada» en esta verificación).
- **Por qué cuenta**: la introducción a Python con mejor producción (Harvard); referente mundial en cursos abiertos.
- **Uso propuesto**: opcional para consolidar Python (el público del piloto ya programa; útil como material de respaldo o para quienes vienen de otros lenguajes).
- **Puntos de entrada**: semanas de unit tests y file I/O (las más útiles para pasar de «saber programar» a «programar bien en Python»).

### Python Data Science Handbook
- **Institución o autor**: Jake VanderPlas (autor; ex director de Big Data en la Universidad de Washington; edición impresa de O'Reilly).
- **URL**: https://jakevdp.github.io/PythonDataScienceHandbook/ — verificada 2026-12-04 (WebFetch). Repo oficial: https://github.com/jakevdp/PythonDataScienceHandbook — verificada 2026-12-04 (GitHub API; último push 2024-06-26).
- **Tipo**: libro abierto (texto completo en la web y como notebooks de Jupyter).
- **Cubre**: IPython, NumPy, pandas, Matplotlib y una introducción a scikit-learn (5 capítulos).
- **Prerrequisitos**: Python básico (implícito en el capítulo 1).
- **Acceso**: gratuito sin registro (web + notebooks); edición impresa de O'Reilly de pago.
- **Licencia o términos** (con URL): README del repo (https://github.com/jakevdp/PythonDataScienceHandbook/blob/master/README.md): «The code in this repository… is released under the MIT license» y «The text content of the book is released under the CC-BY-NC-ND license» (CC BY-NC-ND 3.0 US según el enlace del README).
- **Última edición o actualización**: texto de 2016 (no actualizado a las APIs más recientes de pandas); repo con actividad menor hasta 2024.
- **Por qué cuenta**: el «manual» gratuito más citado del stack NumPy/pandas/Matplotlib; autor reconocido; notebooks ejecutables.
- **Uso propuesto**: fuente para resúmenes + práctica (notebooks) del módulo de manipulación de datos.
- **Puntos de entrada**: capítulos «Introduction to NumPy» y «Data Manipulation with Pandas»; advertencia operativa: partes de pandas pueden estar desactualizadas respecto a pandas 3.x.

### Tutoriales oficiales de NumPy (numpy.org/learn)
- **Institución o autor**: NumPy team (proyecto comunitario, NumFOCUS).
- **URL**: https://numpy.org/learn/ — verificada 2026-12-04 (WebFetch); el quickstart vive en https://numpy.org/doc/stable/user/quickstart.html (enlazado desde la página /learn).
- **Tipo**: guía o documentación + tutoriales (incluye notebooks de la comunidad).
- **Cubre**: colección oficial curada: NumPy Quickstart, «NumPy: the absolute basics for beginners», numpy-tutorials (notebooks), Scientific Python Lectures, 100 NumPy Exercises, entre otros; secciones para principiantes y avanzados.
- **Prerrequisitos**: Python básico.
- **Acceso**: gratuito sin registro.
- **Licencia o términos** (con URL): la página /learn no declara licencia de los tutoriales («no encontrado»); la licencia del proyecto (código y documentación de NumPy) es BSD-3-Clause, declarada en https://github.com/numpy/numpy/blob/main/LICENSE.txt (verificada 2026-12-04, raw 200).
- **Última edición o actualización**: sitio vivo; pie «© 2026 NumPy team».
- **Por qué cuenta**: fuente oficial del paquete que sostiene todo el ecosistema; la curación por la comunidad evita tutoriales desactualizados.
- **Uso propuesto**: práctica y referencia del módulo NumPy.
- **Puntos de entrada**: «NumPy: the absolute basics for beginners» y «NumPy Quickstart Tutorial»; práctica con «100 NumPy Exercises».

### Documentación y guías oficiales de pandas
- **Institución o autor**: pandas development team (NumFOCUS).
- **URL**: https://pandas.pydata.org/docs/ — verificada 2026-12-04 (WebFetch; versión 3.1.2, «Nov 30, 2026»).
- **Tipo**: guía o documentación (getting started, user guide, API reference, developer guide).
- **Cubre**: todo el uso de pandas: estructuras, indexación, joins, reshape, groupby, time series, I/O.
- **Prerrequisitos**: Python básico.
- **Acceso**: gratuito sin registro.
- **Licencia o términos** (con URL): la página declara «pandas is an open source, BSD-licensed library»; licencia del repo: BSD 3-Clause (https://github.com/pandas-dev/pandas/blob/main/LICENSE, verificada 2026-12-04).
- **Última edición o actualización**: pandas 3.1.2 (documentación fechada 2026-11-30).
- **Por qué cuenta**: documentación oficial y actualizada de la herramienta estándar de manipulación de datos; incluye guías de inicio específicas para distintos perfiles.
- **Uso propuesto**: referencia oficial + práctica (user guide como lectura guiada).
- **Puntos de entrada**: sección «Getting started» y «User guide: 10 minutes to pandas».

### Deep Learning with PyTorch: A 60 Minute Blitz (tutoriales oficiales de PyTorch)
- **Institución o autor**: PyTorch Foundation / contributors.
- **URL**: https://docs.pytorch.org/tutorials/beginner/deep_learning_60min_blitz.html — verificada 2026-12-04 (WebFetch; versión v2.15.0+cu132 en la cabecera).
- **Tipo**: taller/guía oficial con notebooks.
- **Cubre**: tensores, torch.autograd, redes neuronales, entrenamiento de un clasificador (CIFAR10), en 4 partes.
- **Prerrequisitos**: Python básico (implícito).
- **Acceso**: gratuito sin registro.
- **Licencia o términos** (con URL): la página del tutorial no declara licencia («no encontrado»); el repo oficial de tutoriales tiene BSD 3-Clause License (https://github.com/pytorch/tutorials/blob/main/LICENSE, verificada 2026-12-04).
- **Última edición o actualización**: documentación v2.15.0 (2026).
- **Por qué cuenta**: primer contacto oficial con el framework de deep learning más usado; actualizado a la versión corriente.
- **Uso propuesto**: práctica (primer laboratorio de deep learning del piloto).
- **Puntos de entrada**: las 4 secciones en orden: Tensors → autograd → Neural Networks → Training a Classifier.

### Machine Learning Crash Course (Google)
- **Institución o autor**: Google (Google for Developers).
- **URL**: https://developers.google.com/machine-learning/crash-course — verificada 2026-12-04 (WebFetch + curl).
- **Tipo**: curso interactivo (lecciones con ejercicios, algunos con TensorFlow/Keras en colab).
- **Cubre**: ML models (linear regression, logistic regression, classification), data (numérica, categórica, datasets/overfitting), advanced (neural networks, embeddings) y real-world ML (production ML, fairness); módulos marcados «New»: «Intro to Large Language Models» y «AutoML».
- **Prerrequisitos**: el curso recomienda conocer Python (no constan en la página verificada).
- **Acceso**: gratuito sin registro (el sign-in de Google solo agrega progreso/badges).
- **Licencia o términos** (con URL): términos estándar de Google for Developers: contenido bajo Creative Commons Attribution 4.0 y código bajo Apache 2.0, declarados en https://developers.google.com/terms/site-policies (verificada 2026-12-04).
- **Última edición o actualización**: versión renovada con «recent advances in AI» y foco en aprendizaje interactivo (módulos nuevos visibles el día de verificación).
- **Por qué cuenta**: Google lo mantiene actualizado; es el curso gratuito de ML más usado en la industria para empezar; enfoque práctico con ejercicios.
- **Uso propuesto**: práctica guiada inicial de ML (antes o en paralelo a ISLP).
- **Puntos de entrada**: módulos «Linear Regression» y «Classification»; «Intro to Large Language Models» como puente hacia IA generativa.

### Kaggle Learn
- **Institución o autor**: Kaggle (Google).
- **URL**: https://www.kaggle.com/learn — verificada 2026-12-04 (curl 200 + web_reader; la página es JS y renderiza catálogo en el navegador; título «Learn Python, Data Viz, Pandas & More | Tutorials | Kaggle»).
- **Tipo**: cursos cortos prácticos con notebooks (micro-cursos).
- **Cubre**: catálogo con Python, data visualization, pandas y más (según título/meta de la página; catálogo completo con JS). Cursos conocidos como Intro to Machine Learning no verificables en el HTML estático («no confirmado» el catálogo exacto el día de verificación).
- **Prerrequisitos**: no constan.
- **Acceso**: gratuito («no-cost courses», descripción oficial de la página); los ejercicios requieren cuenta Kaggle (registro gratuito).
- **Licencia o términos** (con URL): sin licencia abierta del contenido («no encontrado»); términos de uso del sitio: https://www.kaggle.com/terms (verificada 2026-12-04, HTTP 200).
- **Última edición o actualización**: sitio activo (2026).
- **Por qué cuenta**: práctica con notebooks en la nube sin instalación, con datasets reales; formato ideal para proyectos guiados del piloto.
- **Uso propuesto**: práctica/proyectos (laboratorios con datos reales).
- **Puntos de entrada**: los micro-cursos de Python y Pandas del catálogo (verificar catálogo vigente en el navegador al diseñar la ruta).

### MLU-Explain (Amazon Machine Learning University)
- **Institución o autor**: Amazon (Machine Learning University, MLU).
- **URL**: https://mlu-explain.github.io/ — verificada 2026-12-04 (WebFetch). Repo oficial: https://github.com/aws-samples/aws-mlu-explain — verificada 2026-12-04 (LICENSE raw).
- **Tipo**: interactivo (artículos visuales e interactivos).
- **Cubre**: 14 artículos: Neural Networks, Logistic Regression, Linear Regression, ROC & AUC, Cross-Validation, Train/Test/Validation, Precision & Recall, Random Forest, Decision Trees, Bias-Variance Tradeoff, Double Descent (2 versiones), Equality of Odds, Reinforcement Learning.
- **Prerrequisitos**: ninguno declarado.
- **Acceso**: gratuito sin registro.
- **Licencia o términos** (con URL): CC BY-SA 4.0 — LICENSE del repo https://github.com/aws-samples/aws-mlu-explain/blob/main/LICENSE («Creative Commons Attribution-ShareAlike 4.0 International Public License», verificada 2026-12-04).
- **Última edición o actualización**: catálogo de 14 artículos activo (2026); sitio sin fecha explícita.
- **Por qué cuenta**: producida por Amazon MLU; explica con visualizaciones exactamente los conceptos estadísticos/ML del piloto; formato interactivo alineado con la propuesta de ML-ING.
- **Uso propuesto**: fuente para resúmenes interactivos (complemento de probabilidad/estadística aplicada).
- **Puntos de entrada**: «Linear Regression», «Bias-Variance Tradeoff», «Cross-Validation», «Train, Test, and Validation Sets».

### Book of Proof
- **Institución o autor**: Richard Hammack (Virginia Commonwealth University).
- **URL**: https://richardhammack.github.io/BookOfProof/ — verificada 2026-12-04 (WebFetch). La URL histórica https://people.vcu.edu/rhammack/BookOfProof/ redirige a vcu.edu (302) — ver sección de movimientos.
- **Tipo**: libro abierto (PDF gratuito) con impresión de pago opcional.
- **Cubre**: fundamentos de matemáticas discretas y demostraciones: sets, lógica, prueba directa/contrapositiva/contradicción, inducción, funciones, relaciones, cardinalidad.
- **Prerrequisitos**: ninguno (es el «primer curso» de demostraciones).
- **Acceso**: gratuito sin registro (PDF); impresión de pago vía Amazon/Barnes & Noble.
- **Licencia o términos** (con URL): «© 2018 by Richard Hammack; Licensed under a Creative Commons Attribution-NonCommercial-NoDerivative 4.0 License» (declarado en la propia página oficial).
- **Última edición o actualización**: 3.ª edición (2018) con revisión 3.4 del 5 de febrero de 2025 (corrección de erratas, ISBNs sin cambios).
- **Por qué cuenta**: libro aprobado por la Open Textbook Initiative de AIM; referente para leer y escribir demostraciones; útil para el tramo «probabilidad/formalización» del piloto.
- **Uso propuesto**: profundizar (opcional, para lectores que quieran base formal).
- **Puntos de entrada**: capítulos de sets y lógica (primera parte); inducción antes de pruebas por casos en probabilidad.

### Python for Everybody (PY4E)
- **Institución o autor**: Charles R. Severance («Dr. Chuck»), University of Michigan.
- **URL**: https://www.py4e.com/ — verificada 2026-12-04 (WebFetch).
- **Tipo**: curso con video + libro + ejercicios con autograder.
- **Cubre**: programación en Python desde cero: variables, funciones, estructuras de datos, archivos, redes, bases de datos (orientación a datos).
- **Prerrequisitos**: ninguno (curso introductorio).
- **Acceso**: gratuito sin registro (materiales); login gratuito para autograder/foros; certificado de pago vía la especialización de Coursera (ruta alternativa).
- **Licencia o términos** (con URL): «Copyright Creative Commons Attribution 4.0 - Charles R. Severance» (pie del sitio; CC BY 4.0), con código/autograders abiertos en GitHub.
- **Última edición o actualización**: sitio activo (2026); edición concreta «no confirmada» en la página.
- **Por qué cuenta**: el curso gratuito de Python más usado en el mundo académico para principiantes; licencia CC BY 4.0 muy permisiva (permite adaptar y hasta traducir para ML-ING).
- **Uso propuesto**: opcional para el tramo Python de quienes necesiten reforzar lo básico; su licencia CC BY 4.0 lo hace candidato natural para material base de resúmenes adaptables.
- **Puntos de entrada**: capítulos de estructuras de datos y archivos (para programadores que vienen de otros lenguajes, se puede acelerar).

## Recursos nuevos (2023–2026)

### Dive into Deep Learning (D2L)
- **Institución o autor**: Alexander Smola y colaboradores (Zhang, Lipton, Li); 1.ª edición publicada por Cambridge University Press (2023).
- **URL**: https://d2l.ai/ — verificada 2026-12-04 (WebFetch; versión 2026.12.02).
- **Tipo**: libro abierto interactivo con notebooks ejecutables (PyTorch, JAX, TensorFlow, MXNet) + slides.
- **Cubre**: ML clásico y deep learning completo, incluida una sección de «Mathematics for Deep Learning» (álgebra lineal, cálculo/autodiff, probabilidad/estadística, información) con notebooks.
- **Prerrequisitos**: no constan; calculo básico y Python ayudan.
- **Acceso**: gratuito sin registro («Read freely online, download the PDFs, or run the notebooks directly»).
- **Licencia o términos** (con URL): texto CC BY-SA 4.0; código bajo licencia MIT modificada (declarado en el propio sitio d2l.ai).
- **Última edición o actualización**: versión 2026.12.02 (2.ª edición en curso, con capítulos de Transformers, Mamba, diffusion models).
- **Por qué cuenta**: «usado por más de 500 universidades en más de 70 países» (lista de 474 instituciones enlazada en d2l.ai, entre ellas MIT, CMU, Stanford, Berkeley); el recurso abierto más completo y vigente para aprender ML con código.
- **Uso propuesto**: profundizar + práctica (notebooks); el apéndice matemático puede sustentar parte del módulo de matemáticas aplicadas.
- **Puntos de entrada**: parte «Basics» (capítulos 2–5) y apéndice «Mathematics for Deep Learning».

### Neural Networks: Zero to Hero (Andrej Karpathy)
- **Institución o autor**: Andrej Karpathy (ex Tesla AI director, fundador de OpenAI).
- **URL**: playlist oficial https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ — verificada 2026-12-04 (título «Neural Networks: Zero to Hero» confirmado en YouTube; ID obtenido del enlace canónico de la propia página del video «Lecture 1»). Repo oficial: https://github.com/karpathy/nn-zero-to-hero — verificada 2026-12-04 (GitHub API; MIT; último push 2024-08-18).
- **Tipo**: curso con video + notebooks (construye todo desde cero en código).
- **Cubre**: backpropagation desde cero (micrograd), language models carácter a carácter (makemore), GPT desde cero, tokenizador GPT; cada lección con ejercicios.
- **Prerrequisitos**: «assumes basic knowledge of Python and a vague recollection of calculus» (README oficial).
- **Acceso**: gratuito sin registro.
- **Licencia o términos** (con URL): código MIT (https://github.com/karpathy/nn-zero-to-hero, GitHub API); los videos sin licencia abierta declarada («no encontrado» para los videos).
- **Última edición o actualización**: repo con actividad hasta agosto 2024; serie iniciada 2022 y ampliada hasta 2024 (incluye «Let's build GPT» y el tokenizador).
- **Por qué cuenta**: para programadores es la mejor transición de «sé programar» a «entiendo deep learning por dentro»; autor de enorme prestigio; código MIT reutilizable.
- **Uso propuesto**: práctica + profundizar (climax de la ruta de fundamentos hacia ML).
- **Puntos de entrada**: Lecture 1 (micrograd, https://www.youtube.com/watch?v=VMj-3S1tku0) y «Let's build GPT».

### Learn PyTorch for Deep Learning: Zero to Mastery
- **Institución o autor**: Daniel Bourke (mrdbourke).
- **URL**: https://www.learnpytorch.io/ — verificada 2026-12-04 (WebFetch). Repo oficial: https://github.com/mrdbourke/pytorch-deep-learning — verificada 2026-12-04 (GitHub API; MIT; último push 2026-09-27).
- **Tipo**: libro/curso abierto con videos (YouTube), notebooks y ejercicios.
- **Cubre**: 10 capítulos: PyTorch fundamentals, workflow, clasificación, computer vision, custom datasets, modularización, transfer learning, experiment tracking, paper replicating, deployment; sección PyTorch 2.0.
- **Prerrequisitos**: no declarados explícitamente; asume Python básico.
- **Acceso**: gratuito sin registro (versión ZTM de pago es opcional).
- **Licencia o términos** (con URL): MIT (repo oficial, GitHub API).
- **Última edición o actualización**: repo con push 2026-09-27 (mantenido); el sitio cita actualización de contenido en 2023.
- **Por qué cuenta**: el material abierto más práctico y mantenido para aprender PyTorch; usado por miles de autodidactas; código MIT.
- **Uso propuesto**: práctica (laboratorio principal de PyTorch después del blitz oficial).
- **Puntos de entrada**: capítulos 00 y 01 (fundamentals y workflow).

### Learning Data Science
- **Institución o autor**: Sam Lau, Joseph Gonzalez, Deb Nolan (UC Berkeley); O'Reilly Media.
- **URL**: https://learningds.org/ — verificada 2026-12-04 (curl HTTP 200; portada en https://learningds.org/intro.html).
- **Tipo**: libro abierto online (Jupyter Book; edición impresa O'Reilly).
- **Cubre**: el ciclo completo de ciencia de datos: data design, manipulación con pandas y SQL, EDA, visualización, modelos lineales, clasificación, optimización; con case studies (air quality, fake news).
- **Prerrequisitos**: no constan; nivel introductorio-universitario.
- **Acceso**: gratuito sin registro.
- **Licencia o términos** (con URL): «Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)» (declarado en el sitio).
- **Última edición o actualización**: O'Reilly, 2023.
- **Por qué cuenta**: el libro oficial actual del programa de Data Science de UC Berkeley (sucesor de *Computational and Inferential Thinking*); moderno, con pandas actualizado y notebooks.
- **Uso propuesto**: fuente para resúmenes + práctica del módulo de datos (alternativa más moderna al Python Data Science Handbook).
- **Puntos de entrada**: parte «Rectangular Data» (pandas/SQL) y el case study de air quality.

### Scientific Python Lectures
- **Institución o autor**: Scientific Python developers (comunidad de los proyectos NumPy/SciPy/Matplotlib/scikit-learn).
- **URL**: https://lectures.scientific-python.org/ — verificada 2026-12-04 (curl 200 + WebFetch; release 2025.2, © 2025).
- **Tipo**: libro/curso abierto (HTML + PDF) mantenido por el ecosistema scientific-python.
- **Cubre**: Python científico de principio a fin: lenguaje, NumPy, Matplotlib, SciPy, scikit-learn, estadística, SymPy, optimización de código y debugging.
- **Prerrequisitos**: ninguno declarado (empieza en Python básico).
- **Acceso**: gratuito sin registro.
- **Licencia o términos** (con URL): CC BY 4.0 — «All code and material is licensed under a Creative Commons Attribution 4.0 International License» (https://github.com/scipy-lectures/scientific-python-lectures/blob/main/LICENSE.md, verificada 2026-12-04).
- **Última edición o actualización**: release 2025.2 (2025); sucesor de las clásicas scipy-lectures (ahora bajo el dominio scientific-python.org).
- **Por qué cuenta**: el «libro oficial» del ecosistema scientific Python; recomendado en la propia página de aprendizaje de NumPy; licencia CC BY 4.0 ideal para reutilizar (con atribución) en ML-ING.
- **Uso propuesto**: fuente para resúmenes + práctica del módulo Python científico.
- **Puntos de entrada**: capítulos de NumPy y Matplotlib; sección de scikit-learn como primera práctica de ML clásico.

### Machine Learning for Beginners (Microsoft)
- **Institución o autor**: Microsoft (curriculum open source).
- **URL**: https://github.com/microsoft/ML-For-Beginners — verificada 2026-12-04 (WebFetch; ~92.6k stars).
- **Tipo**: currículo abierto (26 lecciones, 52 quizzes, assignments, proyectos).
- **Cubre**: ML clásico con scikit-learn: regresión, clasificación, clustering, NLP básico, series temporales, fairness, ML aplicado; 12 semanas.
- **Prerrequisitos**: no declarados; pensado para principiantes con algo de Python.
- **Acceso**: gratuito sin registro.
- **Licencia o términos** (con URL): MIT (sidebar del repo, verificada 2026-12-04).
- **Última edición o actualización**: repo activo (2457+ commits; traducciones a más de 50 idiomas).
- **Por qué cuenta**: currículo estructurado y listo para usar con quizzes incluidos — útil como esqueleto de práctica; el formato con quizzes encaja con el «seguimiento de progreso» de ML-ING.
- **Uso propuesto**: práctica (estructura de lecciones/quizzes reutilizable).
- **Puntos de entrada**: lecciones 1–7 (introducción e historia del ML, regresión).

### Think Python, 3rd edition
- **Institución o autor**: Allen B. Downey (Green Tea Press / O'Reilly).
- **URL**: https://greenteapress.com/wp/think-python-3rd-edition/ — verificada 2026-12-04 (curl; schema.org del sitio confirma «bookEdition: 3rd edition», O'Reilly, ISBN 9781098155438).
- **Tipo**: libro abierto (lectura online gratuita; cada capítulo es un Jupyter notebook).
- **Cubre**: introducción a Python y al pensamiento de programación: funciones, condicionales, recursión, OOP, estructuras de datos.
- **Prerrequisitos**: ninguno.
- **Acceso**: gratuito sin registro («Read it free online or buy the book»).
- **Licencia o términos** (con URL): «Attribution-NonCommercial-ShareAlike 4.0 International» (CC BY-NC-SA 4.0, declarado en la página del libro).
- **Última edición o actualización**: 3.ª edición, 2024 (actualizada a Python moderno; notebooks por capítulo).
- **Por qué cuenta**: Downey es autor de referencia en libros abiertos de computación; la 3.ª edición (2024) con notebooks es ideal para práctica inmediata.
- **Uso propuesto**: refuerzo de Python para el tramo inicial (opcional para el público del piloto).
- **Puntos de entrada**: capítulos de funciones y estructuras de datos.

### Python for Data Analysis, 3rd Edition (open access)
- **Institución o autor**: Wes McKinney (creador de pandas).
- **URL**: https://wesmckinney.com/book/ — verificada 2026-12-04 (WebFetch).
- **Tipo**: libro open access (HTML gratuito; edición impresa de O'Reilly de pago).
- **Cubre**: NumPy, pandas a fondo, I/O de datos, limpieza, wrangling, visualización, groupby, time series; actualizado a pandas 2.0 y Python 3.10.
- **Prerrequisitos**: Python básico.
- **Acceso**: gratuito sin registro (HTML); impreso de pago.
- **Licencia o términos** (con URL): «In general, the content from this website may not be copied or reproduced. The code examples are MIT-licensed» (declarado en el sitio; código en el repo wesm/pandasbook con MIT).
- **Última edición o actualización**: 3.ª edición (agosto 2022; actualización abril 2023 a pandas 2.0.0).
- **Por qué cuenta**: escrito por el creador de pandas; la referencia canónica de la herramienta, gratis en línea.
- **Uso propuesto**: profundizar en pandas (mejor que el Handbook por vigencia).
- **Puntos de entrada**: capítulos 5–8 (pandas fundamentals, loading, cleaning, wrangling).

### Python Programming MOOC 2025 (University of Helsinki)
- **Institución o autor**: University of Helsinki, Department of Computer Science (MOOC.fi).
- **URL**: https://programming-25.mooc.fi/ — verificada 2026-12-04 (curl 200 + WebFetch).
- **Tipo**: curso MOOC con ejercicios autogradidos y examen.
- **Cubre**: dos cursos BSCS1001 (Introduction to Programming, partes 1–7) y BSCS1002 (Advanced Course in Programming, partes 8–14), 5 ECTS cada uno.
- **Prerrequisitos**: ninguno.
- **Acceso**: gratuito (MOOC abierto; el sitio no menciona coste).
- **Licencia o términos** (con URL): no encontrado en la página del curso.
- **Última edición o actualización**: edición 2025 («open until the end of the year 2025»; el portal mooc.fi publica una edición nueva cada año).
- **Por qué cuenta**: los MOOC de Helsinki son de los cursos abiertos con mejor sistema de ejercicios autogradidos; certificados gestionados por el programa MOOC.fi (detalle de certificado «no confirmado» en la página verificada).
- **Uso propuesto**: alternativa estructurada con práctica autogradida para el tramo Python.
- **Puntos de entrada**: partes 1–4 (sintaxis y estructuras básicas) para acelerar con ejercicios.

### Probabilistic Machine Learning (serie de libros, probml)
- **Institución o autor**: Kevin P. Murphy (Google DeepMind).
- **URL**: https://probml.github.io/pml-book/ — verificada 2026-12-04 (curl; el sitio lista Book 1 «Probabilistic Machine Learning: An Introduction» (2022) y Book 2 «Advanced Topics» (2023)).
- **Tipo**: libros open access (PDFs gratuitos provistos por el autor) + código/notebooks de la serie.
- **Cubre**: la visión probabilística completa del ML: probabilidad, gráficas, inferencia, modelos, deep learning probabilístico (Book 2 más avanzado).
- **Prerrequisitos**: matemáticas universitarias (cálculo y álgebra lineal).
- **Acceso**: gratuito sin registro (PDFs).
- **Licencia o términos** (con URL): no encontrado en la página del sitio (los PDFs son «drafts» gratuitos del autor; sin declaración de licencia visible).
- **Última edición o actualización**: Book 1 (2022), Book 2 (2023).
- **Por qué cuenta**: Murphy es la referencia del enfoque probabilístico moderno; los PDFs abiertos se usan como texto en cursos universitarios.
- **Uso propuesto**: profundizar (referencia avanzada, no para la ruta inicial).
- **Puntos de entrada**: Book 1, capítulos 2–3 (probabilidad y modelos probabilísticos) para complementar la estadística del piloto.

### Stanford CS109: Probability for Computer Scientists
- **Institución o autor**: Stanford University (curso actual dirigido por Chris Gregg; sitio creado por Chris Piech).
- **URL**: https://web.stanford.edu/class/cs109/ — verificada 2026-12-04 (WebFetch; «© Stanford 2026», cuatrimestre Autumn 2026).
- **Tipo**: notas de clase abiertas (28 sesiones) de un curso universitario vigente; assignments y videos requieren login Stanford.
- **Cubre**: probabilidad para CS: counting, probabilidad condicional, variables aleatorias, distribuciones, estimación, con orientación a machine learning.
- **Prerrequisitos**: no constan en la página.
- **Acceso**: notas gratuitas sin registro; videos en Stanford Canvas (requiere autenticación Stanford) y psets en psetapp.stanford.edu (login).
- **Licencia o términos** (con URL): no encontrado (solo «© Stanford 2026»).
- **Última edición o actualización**: Autumn 2026 (activo).
- **Por qué cuenta**: el curso de probabilidad orientada a CS/ML más citado de Stanford; sus notas y material histórico circulan como referencia estándar.
- **Uso propuesto**: fuente de referencia para resúmenes (con la limitación de que el material completo abierto son las notas).
- **Puntos de entrada**: las notas de counting y probabilidad condicional (enlazadas por sesión en la página del curso).

### Understanding Deep Learning (UDL) — verificación parcial
- **Institución o autor**: Simon J.D. Prince; MIT Press.
- **URL**: https://udlbook.github.io/udlbook/ — **no verificada del todo** (motivo: el sitio oficial es una aplicación JavaScript (React) cuyo contenido no renderiza sin JS; el 2026-12-04 solo se pudo confirmar el título y la existencia del repo oficial https://github.com/udlbook/udlbook (GitHub API: «Understanding Deep Learning - Simon J.D. Prince»; licencia del repo: NOASSERTION). El PDF y su declaración de licencia no se pudieron confirmar en esta sesión.
- **Tipo**: libro (según su propio repo, open access con PDF gratuito).
- **Cubre**: deep learning moderno con tratamiento matemático sólido.
- **Prerrequisitos**: matemáticas universitarias.
- **Acceso**: gratuito (según descripción del repo; no confirmado en el sitio).
- **Licencia o términos** (con URL): no confirmado.
- **Última edición o actualización**: MIT Press, 2023 (según catálogo del editor; no re-verificado en la fuente primaria en esta sesión).
- **Por qué cuenta**: libro de 2023 muy adoptado y gratuito, candidato natural para el tramo de deep learning.
- **Uso propuesto**: profundizar (a confirmar tras re-verificación con navegador).
- **Puntos de entrada**: no confirmados.

## Movimientos, renombrados y enlaces caídos

- **6.4310 (MIT)**: el código nuevo de «Probabilistic Systems Analysis and Applied Probability» **no existe en MIT OCW**. Probadas y con 404 el 2026-12-04: `6-4310-...-fall-2018`, `-spring-2018`, `-fall-2022`, `-fall-2023`, y también `6-041-...-fall-2002`. El material vigente en OCW usa los códigos históricos **6.041 (Fall 2010)**, **6.041SC (Fall 2013)** y el recurso **RES.6-012 (Spring 2018)**. La renumeración a 6.4310 corresponde al plan de estudios interno de MIT y no está confirmada en OCW.
- **Book of Proof**: la URL histórica `https://people.vcu.edu/rhammack/BookOfProof/` devuelve 302 a la portada de vcu.edu (VCU retiró las páginas personales). La casa oficial actual es `https://richardhammack.github.io/BookOfProof/` (200, verificada), con revisión 3.4 (feb. 2025).
- **MLU-Explain**: el repositorio antes ubicado en `amazon-science/mlu-explain` devuelve **404** (verificado 2026-12-04). El código oficial vive ahora en `https://github.com/aws-samples/aws-mlu-explain` (licencia CC BY-SA 4.0). El sitio sigue activo en mlu-explain.github.io.
- **Scientific Python Lectures**: el proyecto clásico «scipy-lectures» opera ahora como **lectures.scientific-python.org** (200, release 2025.2). El sitio antiguo scipy-lectures.org no se verificó individualmente en esta sesión.
- **The Elements of Statistical Learning**: el sitio avisa oficialmente (desde 2022) que las referencias internas al viejo dominio `www-stat.stanford.edu/ElemStatLearn` deben cambiarse a `hastie.su.domains/ElemStatLearn`; el sitio usa frames (contenido en main.html/download.html).
- **Google MLCC**: renovado; los módulos «Intro to Large Language Models» y «AutoML» aparecen marcados como «New» en la portada. La licencia no se encontró en el pie de la página del curso, sino en la página general de Google for Developers Site Policies.
- **The Missing Semester**: nueva edición 2026 con cambios de temario (agrega «Packaging and Shipping Code», «Agentic Coding», «Beyond the Code», «Code Quality»; data wrangling pasa a «past special topics»).
- **Understanding Deep Learning**: el sitio oficial migró a una SPA sin contenido accesible sin JavaScript; verificación pendiente de completar con navegador.

## Vacíos

- **Matemáticas para ML en español, abiertas y verificables**: no se encontró ningún curso o libro abierto de calidad (universidad o autor institucional) en español para álgebra lineal/cálculo/probabilidad aplicada a ML. Seeing Theory (versión en español) es el único interactivo verificado con traducción; ML-ING tendrá que generar sus propios resúmenes en español a partir de fuentes en inglés.
- **Libro interactivo de cálculo equivalente a Interactive Linear Algebra**: existe el repaso visual (3Blue1Brown) y los cursos completos de MIT OCW, pero no se encontró un texto interactivo moderno de cálculo con ejercicios integrados comparable al ILA de Georgia Tech.
- **Estadística bayesiana introductoria abierta y verificada en esta sesión**: candidatos conocidos (Think Bayes, Statistical Rethinking) no se verificaron aquí; queda pendiente para otra iteración si el piloto quiere esa unidad.
- **Práctica de probabilidad/estadística interactiva con ejercicios autogradidos abiertos**: los cursos abiertos con autograder verificados son de Python (py4e, MOOC.fi, Kaggle); para matemáticas no se encontró un equivalente abierto verificado.
- **Bootcamp/taller abierto con acompañamiento humano**: no existe equivalente gratuito verificado; los formatos abiertos son autónomos.

## Tu recomendación

Para una ruta piloto dirigida a programadores que entran a ML e IA, incluiría sí o sí:

1. **Mathematics for Machine Learning** (mml-book.github.io) como columna vertebral matemática, con notebooks.
2. **3Blue1Brown Essence of Linear Algebra y Essence of Calculus** para construir intuición visual antes de la teoría.
3. **Interactive Linear Algebra** (Georgia Tech) como texto interactivo de álgebra lineal con ejercicios.
4. **RES.6-012 + 6.041SC (MIT OCW)** como unidad de probabilidad: videos cortos, ejercicios y exámenes resueltos, todo CC BY-NC-SA.
5. **ISLP (statlearning.com, edición Python 2023)** como libro central de estadística/ML aplicada: los labs en Python son exactamente el perfil del piloto.
6. **The Missing Semester (MIT, edición 2026)** para el bloque de entorno de trabajo (shell, Git, debugging, packaging).
7. **Python Data Science Handbook + Scientific Python Lectures (2025, CC BY 4.0)** para NumPy/pandas/Matplotlib, complementados con la documentación oficial de pandas.
8. **PyTorch 60-Minute Blitz + Learn PyTorch (learnpytorch.io, MIT)** como primer laboratorio de deep learning con código moderno.
9. **Google MLCC renovado** como práctica guiada inicial de ML con ejercicios interactivos.
10. **MLU-Explain** (CC BY-SA 4.0) como material de resúmenes visuales reutilizables, junto con Seeing Theory para probabilidad interactiva (con versión en español).

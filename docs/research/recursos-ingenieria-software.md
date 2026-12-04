# Recursos verificados — Ingeniería de Software
_Fecha: 2026-12-04. Investigación para el plan de recursos de ML-ING._

## Resumen

**58 recursos verificados (51 clásicos + 7 nuevos) / 4 no verificados / 0 descartados** (todos los "no verificados" se documentan en «Movimientos, renombrados y enlaces caídos», con el motivo).

Hallazgos clave:

- **OWASP Top 10:2025** ya está publicado (final) y sustituye al 2021; entre los cambios entra **A03:2025 Software Supply Chain Failures** y hay traducción al español en curso. El repositorio oficial está bajo **CC BY-SA 4.0**.
- El repositorio **google/eng-practices** fue **archivado el 21-11-2025** (solo lectura), pero el sitio publicado sigue activo y la documentación de code review de Google permanece bajo **CC BY 3.0**.
- El curso de Christian Kästner (CMU **17-445/17-645**) hoy se llama **"Machine Learning in Production / AI Engineering"** (antes "Software Engineering for AI-Enabled Systems"); la última edición íntegramente pública es **Spring 2023** y todo el material está en GitHub bajo **CC BY-SA 4.0**. Es el puente natural entre ingeniería de software y ML.
- MIT mantiene vivo **6.102 (antes 6.1020/6.031) Software Construction** con edición Spring 2026 (TypeScript, testing, code review) y estrenó **6.1040 Software Construction Studio** (Fall 2025/2026), que integra explícitamente LLMs y agentes de IA en el diseño de software.
- **The Missing Semester** (MIT) publicó edición 2026 con contenido de "programación agéntica" integrado en todas las clases; licencia CC BY-NC-SA.
- La renumeración de EECS en MIT (2023) no se refleja en OpenCourseWare: los algoritmos siguen publicados como **6.006 (Spring 2020)** y **6.046J (Spring 2015)**; 6.1210 = 6.006 y 6.1220 = 6.046J en el catálogo vivo.
- Los recursos nuevos más prometedores para programadores que van hacia ML: **Stanford CS336 Language Modeling from Scratch** (2025, construir un LLM entero desde cero), **Machine Learning Systems** de Vijay Janapa Reddi (Harvard, libro abierto CC BY-NC-SA, MIT Press 2026) y **Made With ML** (MLOps por código, repo MIT).
- En Berkeley casi todos los cursos (CS61A/61B/162/186/170/169A) tienen sitios públicos de Fall 2026 con labs y proyectos; los videos en bCourses requieren cuenta Berkeley, pero CS61A y CS61B publican videos en YouTube.
- **MLOps Zoomcamp** (DataTalksClub) sigue abierto en modo self-paced, pero anunció que no habrá cohorte en vivo en 2026.
- Dos sitios de la lista original no fueron accesibles desde este entorno: **patterns.dev** (el dominio no resuelve y el repo anterior da 404) y **merely-useful.tech** (el libro vive ahora en third-bit.com/py-rse/).

## Criterios

- **Prestigio verificable**: impartido por MIT, Berkeley, Stanford, CMU, Harvard o Helsinki, o publicado por autores con trayectoria (Nystrom, Kleppmann, Ousterhout, Wilson, Grigorik, Winand) o por organizaciones reconocidas (Google, Microsoft, OWASP, The Carpentries, Docker, GitHub). Comprobado siempre en la página oficial.
- **Acceso abierto**: materiales completos consultables sin pagar ni registrarse; se distingue entre gratuito sin registro, gratuito con registro y libro de pago.
- **Vigencia**: edición u oferta reciente (idealmente 2024–2026); se anota la última edición verificada y si el curso sigue dictándose.
- **Enfoque práctico**: ejercicios, labs o proyectos con evaluación automática preferibles a solo lecturas.
- **Apto para programadores**: útil para quien ya sabe programar (evita introducciones básicas salvo como material de repaso); valor añadido para quien apunta a ML/IA.
- **Licencia clara**: se cita la URL de la licencia o se escribe «no encontrada»; nunca se deduce.

## Recursos verificados

Ordenados de más a menos valiosos para una ruta de ingeniería de software dirigida a programadores que entran en ML/IA.

### MIT 6.102 Software Construction (antes 6.031/6.1020)
- **Institución o autor**: MIT EECS
- **URL**: https://web.mit.edu/6.102/www/sp26/ (redirect desde https://mit.edu/6.102) — verificada 2026-12-04
- **Tipo**: notas de clase (lecturas) + problem sets con code review
- **Cubre**: static checking, testing, code review, especificaciones, ADTs e invariantes de representación, interfaces, programación funcional, tipos recursivos, parsing, debugging, concurrencia, message-passing y networking, "little languages". Todo en TypeScript con Git.
- **Prerrequisitos**: saber programar (es un curso de diseño para quienes ya programan).
- **Acceso**: gratuito sin registro
- **Licencia o términos**: no encontrada en el sitio (copyright MIT; sin declaración de reuso)
- **Última edición o actualización**: Spring 2026 (sitio actual en mit.edu/6.102)
- **Por qué cuenta**: es el curso de diseño de software insignia de MIT para undergrads que ya programan; el libro de lecturas (heredero del 6.005/6.031) es referencia clásica de especificaciones, ADT y testing, con problem sets de varias fases (alpha/beta) y code review entre pares.
- **Uso propuesto**: fuente para resúmenes + práctica (problem sets y code review)
- **Puntos de entrada**: lecturas "Basic TypeScript", "Testing", "Code Review", "Specifications", "Abstract Data Types"; PS0–PS4 y archivos de exámenes 2021–2023 con soluciones.

### The Missing Semester of Your CS Education
- **Institución o autor**: MIT (Anish Athalye, Jon Gjengset, Jose Javier Gonzalez Ortiz et al.)
- **URL**: https://missing.csail.mit.edu/ — verificada 2026-12-04
- **Tipo**: curso con video (YouTube) + notas de clase
- **Cubre**: shell, scripting, entornos de desarrollo, editors, Git a fondo, debugging y profiling, metaprogramación (build systems, CI), empaquetado y distribución, calidad de código, seguridad práctica; la edición 2026 integra IA agéntica en cada clase.
- **Prerrequisitos**: ninguna especial (pensado para estudiantes de CS); para programadores es repaso rápido con huecos que suelen quedar sin cubrir.
- **Acceso**: gratuito sin registro
- **Licencia o términos**: CC BY-NC-SA (enlace en pie de página); código del sitio en GitHub
- **Última edición o actualización**: edición 2026 (IAP enero 2026); ediciones 2019–2020 accesibles
- **Por qué cuenta**: MIT, decenas de millones de vistas, y cubre exactamente las herramientas diarias que los cursos formales omiten; edición 2026 al día con herramientas de IA.
- **Uso propuesto**: fuente para resúmenes + práctica (ejercicios por lección)
- **Puntos de entrada**: "Command-line Environment", "Version Control (Git)", "Debugging and Profiling", "Agentic Programming" (2026), "Code Quality".

### Software Engineering at Google
- **Institución o autor**: Google (Titus Winters, Tom Manshreck, Hyrum Wright); O'Reilly, 2020
- **URL**: https://abseil.io/resources/swe-book — verificada 2026-12-04
- **Tipo**: libro abierto (HTML online)
- **Cubre**: filosofía "software engineering vs programming" a lo largo del tiempo, culture/teamwork, processes (code review, testing, CI/CD, deploys), y tools (versionado de código, estándares de estilo, dependencias).
- **Prerrequisitos**: experiencia programando (idealmente en equipo).
- **Acceso**: gratuito sin registro (lectura online; papel de pago)
- **Licencia o términos**: CC BY-NC-ND 4.0 (indicada en la página del libro en abseil.io)
- **Última edición o actualización**: primera edición, 2020 (sin ediciones posteriores)
- **Por qué cuenta**: la referencia más completa y citada sobre cómo se hace ingeniería de software a escala industrial; escrito por Google y usado en decenas de cursos universitarios como lectura obligada.
- **Uso propuesto**: fuente para resúmenes + profundizar
- **Puntos de entrada**: "What Is Software Engineering?", capítulos de Testing Overview y Testing Culture, "Code Review", "Continuous Integration", "Dependency Management".

### Google Engineering Practices (guías de code review)
- **Institución o autor**: Google
- **URL**: https://google.github.io/eng-practices/ — verificada 2026-12-04
- **Tipo**: guía o documentación
- **Cubre**: la guía de revisión de código de Google en dos partes: "The Code Reviewer's Guide" y "The Change Author's Guide"; terminología (CL, LGTM); cómo escribir CLs pequeñas, qué mirar en una review, comentarios corteses y precisos.
- **Prerrequisitos**: saber programar y usar Git/PRs.
- **Acceso**: gratuito sin registro
- **Licencia o términos**: CC BY 3.0 (declarada en el README del repo https://github.com/google/eng-practices; el repo fue archivado el 21-11-2025 y el sitio sigue publicado)
- **Última edición o actualización**: sitio activo, repo archivado (noviembre 2025) — contenido estable
- **Por qué cuenta**: la referencia pública más citada sobre cómo hacer y recibir code reviews; la usan equipos de todo el mundo como base de sus propias guías.
- **Uso propuesto**: fuente para resúmenes + práctica (checklists de review)
- **Puntos de entrada**: "Writing CL Descriptions", "Small CLs", "How to do a code review", "Navigating a CL in review".

### Refactoring.Guru
- **Institución o autor**: Alexander Shvets (Refactoring.Guru)
- **URL**: https://refactoring.guru/ — verificada 2026-12-04
- **Tipo**: interactivo (catálogos ilustrados online)
- **Cubre**: catálogo completo de code smells y técnicas de refactorización, y los 23 patrones de diseño de GoF con ejemplos en 10 lenguajes (C#, C++, Go, Java, PHP, Python, Ruby, Rust, Swift, TypeScript); principios SOLID.
- **Prerrequisitos**: saber programar en un lenguaje OO.
- **Acceso**: gratuito sin registro (contenido web); ebooks y curso premium de pago
- **Licencia o términos**: no encontrada una licencia abierta; copyright "2014–2026 Refactoring.Guru. All rights reserved" con Content Usage Policy propia (https://refactoring.guru/copyright — enlazada desde el pie)
- **Última edición o actualización**: sitio activo (copyright hasta 2026)
- **Por qué cuenta**: la explicación visual más didáctica de refactoring y design patterns; existe **versión completa en español** (refactoring.guru/es), algo raro en este nivel de calidad.
- **Uso propuesto**: fuente para resúmenes (ideal para la propuesta de valor "resumen breve en español") + profundizar
- **Puntos de entrada**: catálogo "Code Smells", "Refactoring Techniques", y "Design Patterns" con ejemplos en el lenguaje del usuario.

### Pro Git (2.ª edición)
- **Institución o autor**: Scott Chacon y Ben Straub; Apress; alojado en git-scm.com
- **URL**: https://git-scm.com/book/en/v2 — verificada 2026-12-04
- **Tipo**: libro abierto (web navegable + PDF/EPUB descargables)
- **Cubre**: Git desde lo básico hasta internals: branching, rebasing, workflows distribuidos, GitHub, hooks, submodules, plumbing commands.
- **Prerrequisitos**: saber programar.
- **Acceso**: gratuito sin registro (papel de pago)
- **Licencia o términos**: CC BY-NC-SA 3.0 (declarada en cada página del libro: "All content is licensed under the Creative Commons Attribution Non Commercial Share Alike 3.0 license", https://git-scm.com/book/en/v2)
- **Última edición o actualización**: 2.ª edición (2014), mantenida con correcciones de la comunidad (repo https://github.com/progit/progit2)
- **Por qué cuenta**: el libro oficial de Git; existe **traducción completa al español** (https://git-scm.com/book/es), clave para la propuesta de ML-ING.
- **Uso propuesto**: fuente para resúmenes + profundizar
- **Puntos de entrada**: capítulo 2 (Git Basics), capítulo 3 (Branching), capítulo 7 (Git Tools: rebase interactivo, bisect, hooks).

### Full Stack Open
- **Institución o autor**: University of Helsinki (con Houston Inc. y otras empresas)
- **URL**: https://fullstackopen.com/en/ — verificada 2026-12-04
- **Tipo**: interactivo (texto + ejercicios guiados; certificado disponible)
- **Cubre**: 14 partes: fundamentos web, React, Node/Express, testing de backend y frontend, gestión de estado, GraphQL, TypeScript, React Native, **CI/CD**, **contenedores (Docker)**, bases de datos relacionales y Next.js.
- **Prerrequisitos**: programación básica (idealmente algo de JS/Python y experiencia con Git).
- **Acceso**: gratuito sin registro (certificado si se entregan ejercicios)
- **Licencia o términos**: CC BY-NC-SA 3.0 (declarada en https://fullstackopen.com/en/about)
- **Última edición o actualización**: curso continuo ("no more yearly versions"); incluye partes de CI/CD y contenedores añadidas en los últimos años
- **Por qué cuenta**: universidad pública europea, cientos de miles de completados, y es el mejor tutorial hands-on gratuito de desarrollo web moderno con testing y despliegue; práctica directa de las herramientas del día a día.
- **Uso propuesto**: práctica (ejercicios y proyectos con autoguardado en GitHub) + profundizar
- **Puntos de entrada**: Parte 0–2 (web/React) para quien venga de Python/Java; Partes 4–5 (testing) y 11–12 (CI/CD + Docker) como puente hacia MLOps.

### MIT 6.5840 Distributed Systems (antes 6.824)
- **Institución o autor**: MIT CSAIL (PDOS; Robert Morris et al.)
- **URL**: https://pdos.csail.mit.edu/6.824/ — verificada 2026-12-04
- **Tipo**: notas de clase + laboratorios (labs en Go)
- **Cubre**: tolerancia a fallos, replicación, consistencia; labs progresivos: MapReduce, servicio clave-valor, **Raft**, KV sobre Raft, sharded KV.
- **Prerrequisitos**: buena base de programación (Go/C) y sistemas (concurrente).
- **Acceso**: gratuito sin registro
- **Licencia o términos**: CC BY 3.0 US (enlace en pie de página del sitio)
- **Última edición o actualización**: Spring 2026 (sitio con enlaces a todas las ediciones desde 2000)
- **Por qué cuenta**: el curso de sistemas distribuidos más imitado del mundo; sus labs de Raft son el estándar de oro para aprender replicación de estado; imprescindible para entender la infraestructura detrás del ML distribuido.
- **Uso propuesto**: práctica (labs) + profundizar
- **Puntos de entrada**: Lab 1 (MapReduce), Labs 2–3 (Raft), notas de clase de Raft y fault tolerance.

### Operating Systems: Three Easy Pieces (OSTEP)
- **Institución o autor**: Remzi y Andrea Arpaci-Dusseau (University of Wisconsin–Madison)
- **URL**: https://pages.cs.wisc.edu/~remzi/OSTEP/ (redirect desde www.ostep.org) — verificada 2026-12-04
- **Tipo**: libro abierto (PDFs por capítulos) + homeworks con simuladores
- **Cubre**: virtualización (procesos, scheduling, memoria virtual), concurrencia (locks, semáforos, condition variables), persistencia (discos, RAID, FS, journaling), y capítulos nuevos de seguridad; incluye proyectos xv6.
- **Prerrequisitos**: saber programar en C (o disposición a aprenderlo); idealmente un curso introductorio de sistemas.
- **Acceso**: gratuito sin registro (PDFs por capítulos "will always be free"); papel/PDF de pago opcionales
- **Licencia o términos**: no encontrada (no declara licencia; pide citar el libro y enlazar directamente a los capítulos)
- **Última edición o actualización**: versión 1.10, noviembre 2023
- **Por qué cuenta**: el libro gratuito de sistemas operativos más usado en universidades; explica con claridad los conceptos que cualquier ingeniero de ML necesita para entender GPU/CPU scheduling, memoria y almacenamiento.
- **Uso propuesto**: fuente para resúmenes + profundizar
- **Puntos de entrada**: "Processes", "Direct Execution", "The Crux of Concurrency" (cap. 26 en adelante), homeworks con simuladores (https://pages.cs.wisc.edu/~remzi/OSTEP/Homework/homework.html).

### CMU 15-445/645 Intro to Database Systems (Andy Pavlo)
- **Institución o autor**: Carnegie Mellon University (Andy Pavlo, Jignesh Patel)
- **URL**: https://15445.courses.cs.cmu.edu/fall2025/ — verificada 2026-12-04
- **Tipo**: curso con video (playlist YouTube) + proyectos (BusTub)
- **Cubre**: almacenamiento (heaps, log-structured), índices (B+ trees, hash, vectoriales), SQL y procesamiento de consultas, transacciones (ACID, control de concurrencia), recuperación, optimización de queries, arquitecturas paralelas/distribuidas y NoSQL.
- **Prerrequisitos**: programación sólida en C++ (para los labs de BusTub) y estructuras de datos.
- **Acceso**: gratuito sin registro (videos y slides públicos)
- **Licencia o términos**: no encontrada
- **Última edición o actualización**: Fall 2025 (sitio archivado; archivo de ofertas desde 2017)
- **Por qué cuenta**: el curso de bases de datos más seguido por ingenieros de software; el motor BusTub es un proyecto de código abierto en el que se implementa cada componente; base directa para sistemas vectoriales y RAG.
- **Uso propuesto**: fuente para resúmenes + práctica (proyectos BusTub)
- **Puntos de entrada**: lectures 1–3 (storage), lectures de B+ Trees y Concurrency Control; notes.md del curso (https://15445.courses.cs.cmu.edu/fall2025/notes/).

### Berkeley CS61A Structure and Interpretation of Computer Programs
- **Institución o autor**: UC Berkeley
- **URL**: https://cs61a.org/ (actual: fa26) — verificada 2026-12-04
- **Tipo**: curso con video (YouTube/bCourses) + interactivo (labs, proyectos autograduados)
- **Cubre**: abstracción y paradigmas: funciones de orden superior, recursión, objetos, inmutabilidad, intérpretes, SQL; Fall 2026 añade programación funcional con Gleam y un proyecto en TypeScript.
- **Prerrequisitos**: ninguno formal (para programadores es parcialmente repaso, pero su tratamiento de abstracción e intérpretes es excelente).
- **Acceso**: gratuito sin registro
- **Licencia o términos**: no encontrada (copyright Regents of the University of California; sitio basado en plantillas open source)
- **Última edición o actualización**: Fall 2026
- **Por qué cuenta**: el curso introductorio más referenciado de EE. UU.; proyectos con autograder público (Hog, Cats, Ants) funcionan como práctica autónoma de calidad.
- **Uso propuesto**: práctica (labs/proyectos) + fuente para resúmenes de abstracción
- **Puntos de entrada**: Labs 1–11, proyecto "Ants vs. SomeBees", lecturas del libro Composing Programs (composingprograms.com).

### Berkeley CS61B Data Structures
- **Institución o autor**: UC Berkeley (Josh Hug)
- **URL**: https://fa26.datastructur.es/ — verificada 2026-12-04 (cs61b.org redirige aquí)
- **Tipo**: curso con video (YouTube) + interactivo (labs y proyectos autograduados)
- **Cubre**: estructuras de datos y algoritmos en Java con foco en ingeniería: listas, árboles (BST, B-tree, red-black), hashing, tries, grafos, sorts, análisis asintótico, debugging y testing; proyecto grande BYOW.
- **Prerrequisitos**: programación orientada a objetos básica (equivale a CS61A).
- **Acceso**: gratuito sin registro
- **Licencia o términos**: no encontrada (copyright Regents; material del curso en GitHub Berkeley-CS61B)
- **Última edición o actualización**: Fall 2026
- **Por qué cuenta**: la referencia para dominar estructuras de datos con proyectos realistas; el textbook en GitBook (cs61b-2.gitbook.io) y el archive de exámenes son recursos abiertos de altísima calidad.
- **Uso propuesto**: práctica (labs y proyectos) + profundizar
- **Puntos de entrada**: Labs de testing/debugging, proyectos Percolation y BYOW; "Asymptotics I–III".

### CMU 17-445/17-645 Machine Learning in Production / AI Engineering (antes Software Engineering for AI-Enabled Systems)
- **Institución o autor**: Carnegie Mellon University (Christian Kästner, con Claire Le Goues)
- **URL**: https://ckaestne.github.io/seai/ — verificada 2026-12-04 (edición más reciente pública: https://mlip-cmu.github.io/s2023/ y repo https://github.com/ckaestne/seai, rama F2022)
- **Tipo**: curso con video (grabaciones 2020) + notas de clase (slides/markdown) + assignments
- **Cubre**: todo el ciclo de sistemas con ML: requirements, arquitectura de sistemas con modelos, calidad del modelo y del sistema, testing de modelos y datos, despliegue, monitorización, deuda técnica, fairness, threat modeling, MLOps; recitaciones de Kafka, Docker, Prometheus/Grafana.
- **Prerrequisitos**: programación y bases de ML básicas.
- **Acceso**: gratuito sin registro
- **Licencia o términos**: CC BY-SA 4.0 (archivo LICENSE.md del repo https://github.com/ckaestne/seai, rama F2022)
- **Última edición o actualización**: Spring 2023 (edición pública más reciente; grabaciones de 2020 marcadas como algo desactualizadas)
- **Por qué cuenta**: el curso universitario de referencia mundial sobre ingeniería de software para sistemas con IA; su bibliografía anotada y slides son el mapa más completo del área, y el nombre actual responde a la pregunta pendiente del plan (17-445 = "Machine Learning in Production / AI Engineering", antes SE4AI).
- **Uso propuesto**: fuente para resúmenes + profundizar (esqueleto ideal para una ruta ML-ING)
- **Puntos de entrada**: "Quality attributes of ML components", "Testing ML components", "Model deployment", "Monitoring", bibliografía anotada del sitio S2023.

### System Design Primer
- **Institución o autor**: Donne Martin (open source)
- **URL**: https://github.com/donnemartin/system-design-primer — verificada 2026-12-04
- **Tipo**: guía o documentación (repo con guías, ejercicios y flashcards Anki)
- **Cubre**: escalabilidad vs rendimiento, CAP, balanceadores, CDN, caché (estrategias), SQL vs NoSQL (replicación, sharding, federación), colas, diseño de sistemas reales (Pastebin, Twitter feed, web crawler, key-value store...), diseño OO.
- **Prerrequisitos**: saber programar y nociones de redes/BD.
- **Acceso**: gratuito sin registro
- **Licencia o términos**: CC BY 4.0 (LICENSE.txt en el repo)
- **Última edición o actualización**: repo vivo (379k+ estrellas; actualizaciones continuas)
- **Por qué cuenta**: el material abierto más usado para aprender diseño de sistemas; incluye flashcards y traducciones (español como traducción comunitaria enlazada).
- **Uso propuesto**: fuente para resúmenes + profundizar
- **Puntos de entrada**: "System design topics: start here" y los ejercicios de diseño con soluciones; sección de entrevistas solo si el usuario la necesita.

### Harvard CS50W Web Programming with Python and JavaScript
- **Institución o autor**: Harvard University (David J. Malan, Brian Yu)
- **URL**: https://cs50.harvard.edu/web/ — verificada 2026-12-04
- **Tipo**: curso con video (YouTube/edX) + proyectos autograduados
- **Cubre**: HTML/CSS, Git, Python, Django, SQL/migrations, JavaScript, testing y CI/CD, escalabilidad y seguridad, proyecto final.
- **Prerrequisitos**: CS50 o experiencia previa en cualquier lenguaje.
- **Acceso**: gratuito sin registro (certificado verificado de pago vía edX)
- **Licencia o términos**: CC BY-NC-SA 4.0 (https://cs50.harvard.edu/web/license/)
- **Última edición o actualización**: oferta continua (edición vigente en el sitio)
- **Por qué cuenta**: Harvard, producción impecable, proyectos con autograder; la ruta más accesible de web engineering para quien ya programa.
- **Uso propuesto**: práctica (proyectos semanales) + fuente para resúmenes
- **Puntos de entrada**: lectures de Django y Testing/CI-CD; proyectos 2–5.

### Crafting Interpreters
- **Institución o autor**: Robert Nystrom (Google, Dart)
- **URL**: https://craftinginterpreters.com/ — verificada 2026-12-04
- **Tipo**: libro abierto (lectura completa online gratuita; papel/ebook de pago)
- **Cubre**: dos intérpretes completos para el lenguaje Lox: jlox (Java: scanning, parsing, semántica, closures, clases) y clox (C: bytecode, VM, GC, constant folding).
- **Prerrequisitos**: programación sólida en Java y luego C.
- **Acceso**: gratuito sin registro (web); papel/ebook/PDF de pago
- **Licencia o términos**: código MIT; texto CC BY-NC-ND 4.0 (archivo LICENSE del repo https://github.com/munificent/craftinginterpreters)
- **Última edición o actualización**: libro finalizado (© 2015–2021); sigue en línea
- **Por qué cuenta**: el libro más elogiado para entender cómo funcionan los lenguajes por dentro; lectura y código impecables; los intérpretes y el test suite son práctica perfecta de diseño de software "de verdad".
- **Uso propuesto**: profundizar + práctica (implementar Lox siguiendo el libro)
- **Puntos de entrada**: parte I (jlox, caps. 4–10) si se quiere parsing/testing; el test suite del repo para validar implementaciones propias.

### OWASP Top 10:2025
- **Institución o autor**: OWASP Foundation
- **URL**: https://owasp.org/Top10/2025/ — verificada 2026-12-04 (owasp.org/Top10/ redirige aquí; repo https://github.com/OWASP/Top10)
- **Tipo**: guía o documentación (documento estándar)
- **Cubre**: los 10 riesgos críticos de seguridad en aplicaciones web según consenso 2025: A01 Broken Access Control, A02 Security Misconfiguration, **A03 Software Supply Chain Failures** (nueva), A04 Cryptographic Failures, A05 Injection, A06 Insecure Design, A07 Authentication Failures, A08 Software/Data Integrity Failures, A09 Security Logging and Alerting Failures, A10 Mishandling of Exceptional Conditions.
- **Prerrequisitos**: ninguna especial; útil junto a la Cheat Sheet Series.
- **Acceso**: gratuito sin registro
- **Licencia o términos**: CC BY-SA 4.0 (archivo LICENSE del repo https://github.com/OWASP/Top10)
- **Última edición o actualización**: OWASP Top 10:2025 (Release final; la 2021 está marcada SUPERSEDED). Existe traducción al español publicándose (edición es/ enlazada en el sitio).
- **Por qué cuenta**: el estándar de facto de seguridad de aplicaciones; la edición 2025 incorpora riesgos de cadena de suministro, muy pertinente para ingeniería de ML con dependencias y modelos de terceros.
- **Uso propuesto**: fuente para resúmenes + práctica (auditar proyectos propios)
- **Puntos de entrada**: A03:2025 (Software Supply Chain Failures), A01 (Broken Access Control), y la "Introduction" con novedades respecto a 2021.

### OWASP Cheat Sheet Series
- **Institución o autor**: OWASP Foundation
- **URL**: https://cheatsheetseries.owasp.org/ — verificada 2026-12-04
- **Tipo**: guía o documentación (130+ cheat sheets)
- **Cubre**: autenticación/sesiones, prevención de inyección y XSS, criptografía y TLS, contenedores y Kubernetes, CI/CD y cloud, seguridad de frameworks, y temas emergentes de seguridad de IA/LLM (agentes, RAG, MCP).
- **Prerrequisitos**: nociones de desarrollo web.
- **Acceso**: gratuito sin registro
- **Licencia o términos**: CC BY-SA 4.0 (declarada en el pie del sitio: https://creativecommons.org/licenses/by-sa/4.0/)
- **Última edición o actualización**: mantenida continuamente (feed de novedades ATOM del sitio)
- **Por qué cuenta**: la colección de guías prácticas de seguridad más usada por desarrolladores; cada cheat sheet es exactamente el formato "resumen breve y práctico" que ML-ING quiere emular.
- **Uso propuesto**: fuente para resúmenes + profundizar
- **Puntos de entrada**: "Authentication Cheat Sheet", "SQL Injection Prevention", "Docker Security Cheat Sheet", "LLM Prompt Injection".

### CMU 15-213/15-513 Introduction to Computer Systems (CS:APP)
- **Institución o autor**: Carnegie Mellon University (Randal Bryant, David O'Hallaron, Phillip Gibbons...)
- **URL**: https://www.cs.cmu.edu/~213/ — verificada 2026-12-04 (libro: https://csapp.cs.cmu.edu/)
- **Tipo**: notas de clase + laboratorios (9 labs)
- **Cubre**: la visión de programador del hardware: representación de datos, código a nivel máquina, jerarquía de memoria, cache, linking, excepciones, memoria virtual, I/O, redes, concurrencia.
- **Prerrequisitos**: 15-122 (programación imperativa); para programadores autodidactas, conocimientos de C ayudan.
- **Acceso**: gratuito sin registro (labs, slides y recitaciones públicos)
- **Licencia o términos**: no encontrada (material con copyright de CMU)
- **Última edición o actualización**: Fall 2026
- **Por qué cuenta**: el curso clásico "systems para programadores"; los labs (bomb lab, attack lab, cache lab, malloc lab) son legendarios y públicos; el libro CS:APP 3.ª ed. (2016) es su libro de texto.
- **Uso propuesto**: práctica (labs) + profundizar
- **Puntos de entrada**: labs públicos del schedule Fall 2026; capítulos 1–3 y 6 de CS:APP.

### Berkeley CS169A Introduction to Software Engineering
- **Institución o autor**: UC Berkeley (Armando Fox, David Patterson)
- **URL**: https://cs169.org/ (actual: fa26) — verificada 2026-12-04
- **Type**: notas de clase + assignments (CHIPS) con autograder
- **Cubre**: ingeniería de software de SaaS en equipo: diseño modular, patterns, BDD/TDD con Ruby/Rails/Cucumber/RSpec, refactoring de código legado, agilidad; libro Engineering Software as a Service (ESaaS), 2.ª ed., PDF gratuito y legal por capítulos en saasbook.info.
- **Prerrequisitos**: programación equivalente a CS61B (el curso empieza con Ruby).
- **Acceso**: gratuito sin registro (libro PDF por capítulos gratuito; videos Fall 2023 restringidos a berkeley.edu)
- **Licencia o términos**: no encontrada para los slides; política del sitio prohíbe redistribuir tareas/exámenes y **usar el material para entrenar modelos de IA públicos** (declarada en el sitio fa26). El libro ESaaS en saasbook.info: gratuito por capítulos, copyright de los autores.
- **Última edición o actualización**: Fall 2026
- **Por qué cuenta**: Fox/Patterson; el único gran curso de "software engineering clásico" (agile, TDD, SaaS) con libro gratuito; complementa a 6.102 con la vista de producto/equipo.
- **Uso propuesto**: fuente para resúmenes (con el libro ESaaS) + práctica (CHIPS)
- **Puntos de entrada**: capítulos de ESaaS sobre TDD/BDD y refactoring; los CHIPS de Rails/RSpec.

### Operating Systems: Berkeley CS162 Operating Systems and System Programming
- **Institución o autor**: UC Berkeley (John Kubiatowicz)
- **URL**: https://cs162.org/ — verificada 2026-12-04
- **Tipo**: notas de clase + laboratorios (Pintos)
- **Cubre**: hilos y procesos, sincronización, scheduling, memoria virtual, sistemas de archivos, E/S, y sistemas distribuidos (RPC, Raft, TCP/IP); homeworks de shell, HTTP, MapReduce y Raft (versiones en C y Rust).
- **Prerrequisitos**: CS61B/CS61C o equivalente.
- **Acceso**: gratuito sin registro (videos solo en bCourses, requieren cuenta Berkeley)
- **Licencia o términos**: no encontrada
- **Última edición o actualización**: Fall 2026
- **Por qué cuenta**: junto a 6.1810, la referencia de SO con proyectos tipo Pintos; los homeworks de MapReduce/Raft son muy apropiados para programadores.
- **Uso propuesto**: profundizar + práctica (homeworks públicos)
- **Puntos de entrada**: HW2 (shell), HW5 (MapReduce), HW6 (Raft en C o Rust); lecturas OSTEP asociadas en el schedule.

### MIT 6.1810 Operating System Engineering (antes 6.828/6.S081)
- **Institución o autor**: MIT CSAIL (PDOS; Frans Kaashoek, Robert Morris)
- **URL**: https://pdos.csail.mit.edu/6.828/ — verificada 2026-12-04
- **Tipo**: notas de clase + laboratorios (xv6 en RISC-V)
- **Cubre**: diseño e implementación de un SO real con xv6: syscalls, page tables, traps, locks, filesystem, mmap, driver de red.
- **Prerrequisitos**: C sólido y nociones de arquitectura de computadores.
- **Acceso**: gratuito sin registro
- **Licencia o términos**: CC BY 3.0 US (enlace en pie de página)
- **Última edición o actualización**: Fall 2026
- **Por qué cuenta**: el curso sobre el que está escrito el libro xv6; los labs son la mejor manera de "tocar" un kernel; base sólida para entender el software de infraestructura de ML.
- **Uso propuesto**: práctica (labs xv6) + profundizar
- **Puntos de entrada**: Lab syscall, Lab page tables, Lab locks; libro xv6 (book-riscv-rev3).

### Berkeley CS186 Introduction to Database Systems
- **Institución o autor**: UC Berkeley (Alvin Cheung)
- **URL**: https://cs186berkeley.net/ — verificada 2026-12-04
- **Tipo**: notas de clase + proyectos
- **Cubre**: SQL, almacenamiento y buffers, índices (B+ trees, espaciales y vectoriales), procesamiento y optimización de consultas, transacciones (concurrencia y recuperación), sistemas distribuidos (2PC, Paxos), NoSQL (MongoDB, MapReduce, Spark).
- **Prerrequisitos**: CS61B o equivalente.
- **Acceso**: gratuito sin registro (slides en Google Drive, notes, proyectos; videos en bCourses restringidos)
- **Licencia o términos**: no encontrada
- **Última edición o actualización**: Fall 2026
- **Por qué cuenta**: curso completo con 7 proyectos públicos y notas; el calendario de 2026 ya incluye índices vectoriales, muy relevante para búsqueda semántica/ML.
- **Uso propuesto**: práctica (proyectos) + fuente para resúmenes
- **Puntos de entrada**: proyectos de B+ Trees y Query Optimization; notes sobre índices vectoriales.

### MIT 6.006 Introduction to Algorithms (OCW, equivale al actual 6.1210)
- **Institución o autor**: MIT (Erik Demaine, Jason Ku, Justin Solomon)
- **URL**: https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/ — verificada 2026-12-04
- **Tipo**: curso con video (lectures y recitaciones) + problem sets
- **Cubre**: modelado de problemas computacionales, estructuras de datos (sorting, hashing, trees, graphs), paradigmas (divide and conquer, DP, greedy), shortest paths, dynamic programming avanzada.
- **Prerrequisitos**: matemática discreta y programación (6.100A/6.100L).
- **Acceso**: gratuito sin registro
- **Licencia o términos**: CC BY-NC-SA 4.0 (pie de página OCW; términos generales: https://ocw.mit.edu/terms/)
- **Última edición o actualización**: Spring 2020 (OCW no publica aún el número vivo 6.1210)
- **Por qué cuenta**: MIT; la introducción a algoritmos con mejor relación profundidad/clarity en video abierto; base obligatoria para entrevistas y para sistemas eficientes.
- **Uso propuesto**: fuente para resúmenes + práctica (problem sets con soluciones)
- **Puntos de entrada**: lectures de hashing y dynamic programming; los "unit" problem sets con soluciones.

### MIT 6.100L Introduction to CS and Programming using Python (OCW; versión OCW del 6.100A)
- **Institución o autor**: MIT (Ana Bell)
- **URL**: https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/ — verificada 2026-12-04
- **Tipo**: curso con video + problem sets
- **Cubre**: fundamentos de programación en Python 3: control, funciones, recursión, estructuras de datos, complejidad básica, OO ligera. (6.100L contiene todo el material de 6.100A más sesiones extra; 6.100A es la versión residencial.)
- **Prerrequisitos**: ninguno (diseñado para principiantes).
- **Acceso**: gratuito sin registro
- **Licencia o términos**: CC BY-NC-SA 4.0 (pie de página OCW; https://ocw.mit.edu/terms/)
- **Última edición o actualización**: Fall 2022 (el predecesor 6.0001 Fall 2016 sigue disponible)
- **Por qué cuenta**: MIT; para el público del piloto que ya programa funciona como repaso rápido y unificación de Python; para el resto es la puerta de entrada.
- **Uso propuesto**: fuente para resúmenes (nivel básico) + práctica
- **Puntos de entrada**: problem sets 1–5; lectures de recursión y complejidad.

### Berkeley CS170 Efficient Algorithms and Intractable Problems
- **Institución o autor**: UC Berkeley (Nika Haghtalab, John Wright)
- **URL**: https://cs170.org/ — verificada 2026-12-04
- **Tipo**: notas de clase (PDFs) + homework con soluciones
- **Cubre**: divide and conquer, grafos, greedy, programación dinámica, LP y network flow, P/NP y reducciones, algoritmos aleatorizados y online; texto base Algorithms de Dasgupta–Papadimitriou–Vazirani (capítulos gratuitos en la web de los autores).
- **Prerrequisitos**: CS61B y matemática discreta.
- **Acceso**: gratuito sin registro
- **Licencia o términos**: no encontrada (copyright Regents/autoría DPV para el libro)
- **Última edición o actualización**: Fall 2026
- **Por qué cuenta**: curso de diseño de algoritmos de referencia con notes y soluciones públicas; el DPV es gratuito como lectura enlazada.
- **Uso propuesto**: profundizar + práctica (homeworks con soluciones)
- **Puntos de entrada**: notes de DP y de "coping with NP-completeness"; homeworks con soluciones.

### Stanford CS144 Introduction to Computer Networking
- **Institución o autor**: Stanford (Keith Winstein)
- **URL**: https://cs144.github.io/ — verificada 2026-12-04
- **Tipo**: laboratorios (8 checkpoints en C++) + notas de clase
- **Cubre**: construir un stack de red completo por dentro: byte stream reassembly, TCP sender/receiver, ARP, IP router, mini-Internet; teoría de packet switching, control de congestión, routing.
- **Prerrequisitos**: programación en C++ y nociones de sistemas.
- **Acceso**: gratuito sin registro (slides y notas públicos; algunos videos de congestion control en YouTube)
- **Licencia o términos**: no encontrada
- **Última edición o actualización**: Fall 2026
- **Por qué cuenta**: sus labs (antes por UDP; ahora "minnow" en C++) son la mejor práctica abierta de redes para ingenieros; la mentalidad de "fiabilidad sobre medios no fiables" se traslada directo a sistemas de ML distribuidos.
- **Uso propuesto**: práctica (checkpoints) + profundizar
- **Puntos de entrada**: Checkpoints 1–4 (TCP), Checkpoint 6 (router IP).

### Berkeley CS186 / Stanford CS149 / CS161 / CS155 / CS147 (grupo de cursos Stanford/Berkeley complementarios)
_Sus fichas individuales están abajo para no romper el formato; se agrupan aquí en el orden de lectura de la ruta._

### Stanford CS149 Parallel Computing
- **Institución o autor**: Stanford (Kayvon Fatahalian, Kunle Olukotun)
- **URL**: https://gfxcourses.stanford.edu/cs149/ — verificada 2026-12-04
- **Tipo**: notas de clase + assignments públicos en GitHub
- **Cubre**: paralelismo en CPU/GPU: SIMD, hilos, work stealing (Cilk), CUDA, data-parallel ops, **DNNs en GPU (transformers)**, aceleradores (assignment con Trainium2), cache coherence.
- **Prerrequisitos**: CS110 o equivalente (sistemas).
- **Acceso**: gratuito sin registro (assignments públicos; videos 2023 públicos en YouTube de Stanford, los de 2025 no)
- **Licencia o términos**: no encontrada
- **Última edición o actualización**: Fall 2025
- **Por qué cuenta**: el curso abierto que mejor conecta programación de sistemas con la ejecución de modelos de deep learning en GPUs y aceleradores; assignment de transformer en GPU directamente relevante para ML.
- **Uso propuesto**: profundizar + práctica (assignments en GitHub)
- **Puntos de entrada**: lectures de "DNNs on GPUs" y "data-parallel thinking"; assignment de CUDA (circle renderer).

### Stanford CS155 Computer and Network Security
- **Institución o autor**: Stanford
- **URL**: https://cs155.stanford.edu/ — verificada 2026-12-04
- **Tipo**: notas de clase + proyectos prácticos
- **Cubre**: seguridad de sistemas y web: control hijacking, memory safety, seguridad web (XSS, CSRF, SQLi), seguridad de redes; proyectos hands-on de cada área; exámenes de práctica 2014–2024.
- **Prerrequisitos**: CS110 o equivalente; algo de redes.
- **Acceso**: gratuito sin registro (videos solo vía Canvas)
- **Licencia o términos**: no encontrada
- **Última edición o actualización**: Spring 2026
- **Por qué cuenta**: Stanford; los proyectos públicos son práctica realista de seguridad para desarrolladores; complementa OWASP con profundidad de sistemas.
- **Uso propuesto**: profundizar + práctica (proyectos)
- **Puntos de entrada**: Project 2 (web security) junto a OWASP Cheat Sheets.

### Stanford CS161 Design and Analysis of Algorithms
- **Institución o autor**: Stanford
- **URL**: https://web.stanford.edu/class/cs161/ (cs161.stanford.edu redirige aquí) — verificada 2026-12-04
- **Tipo**: notas de clase (sitio de verano 2026 con prerrequisitos detallados; las ediciones de invierno publican course notes)
- **Cubre**: análisis de algoritmos con probabilidad y lógica: sorting/searching, grafos, técnicas de análisis; prerrequisitos declarados: nivel CS109 (probabilidad), CS103 (pruebas), CS106B (programación).
- **Prerrequisitos**: los tres anteriores.
- **Acceso**: gratuito sin registro (la edición Summer 2026 no publica notes; el archive de Stanford sí conserva ediciones con notas)
- **Licencia o términos**: no encontrada
- **Última edición o actualización**: Summer 2026 (sitio accesible)
- **Por qué cuenta**: Stanford; alternativa de análisis de algoritmos más matemática que CS170; útil como segunda lectura.
- **Uso propuesto**: profundizar
- **Puntos de entrada**: course notes de las ediciones de invierno conservadas en web.stanford.edu/class/archive.

### Stanford CS110 Principles of Computer Systems
- **Institución o autor**: Stanford (Jerry Cain)
- **URL**: https://web.stanford.edu/class/cs110/ — verificada 2026-12-04 (el sitio público muestra Winter 2022 como última oferta publicada; el curso sigue activo en el catálogo de Stanford)
- **Tipo**: notas de clase + labs/assignments (handouts públicos)
- **Cubre**: filesystems y syscalls, procesos (fork/exec, pipes, señales), memoria virtual, multithreading (mutexes, condition variables, semáforos, thread pools), redes y servidores (HTTP, proxies), MapReduce en C++.
- **Prerrequisitos**: programación en C/C++ (CS106B).
- **Acceso**: gratuito sin registro (slides y handouts públicos; videos internos de Stanford)
- **Licencia o términos**: no encontrada
- **Última edición o actualización**: Winter 2022 (última publicada)
- **Por qué cuenta**: la introducción "c++-céntrica" a sistemas para programadores de aplicaciones; assignments muy pragmáticos (shell, agregador RSS, proxy HTTP con caché).
- **Uso propuesto**: profundizar + práctica (handouts de assignments)
- **Puntos de entrada**: assignments 1–6 (stsh, RSS aggregator, proxy); labs 1–8.

### Stanford CS147 Introduction to Human-Computer Interaction Design
- **Institución o autor**: Stanford (HCI Group; James Landay)
- **URL**: https://hci.stanford.edu/courses/cs147/2025/au — verificada 2026-12-04 (nombre vigente en el catálogo: "Introduction to Human-Computer Interaction Design")
- **Tipo**: curso con video (clases pasadas) + proyecto de diseño en equipo
- **Cubre**: diseño centrado en usuario: needfinding, prototipado (papel → wireframes → código), evaluación (pruebas de usabilidad), principios cognitivos y diseño visual; la oferta 2025 incluye diseño de interacciones agénticas con IA.
- **Prerrequisitos**: CS106B/106X o experiencia equivalente.
- **Acceso**: gratuito sin registro (videos de clases pasadas enlazados desde el sitio)
- **Licencia o términos**: no encontrada
- **Última edición o actualización**: Autumn 2025
- **Por qué cuenta**: Stanford; el recurso universitario abierto más sólido de HCI; pertinente para ML-ING porque el producto (resúmenes en español + profundización) necesita diseño de UX básico.
- **Uso propuesto**: fuente para resúmenes (módulo opcional de HCI)
- **Puntos de entrada**: videos de clases pasadas; assignment de prototipado medium-fi.

### MIT OCW 6.5830 Database Systems (Fall 2023)
- **Institución o autor**: MIT (Samuel Madden, Tim Kraska)
- **URL**: https://ocw.mit.edu/courses/6-5830-database-systems-fall-2023/ — verificada 2026-12-04
- **Tipo**: notas de clase + labs (SimpleDB) + exams con soluciones
- **Cubre**: mismo dominio que 15-445 desde la tradición MIT: relational model, indexing, query processing, transactions; labs en Java sobre SimpleDB.
- **Prerrequisitos**: programación (Java) y 6.006 o equivalente.
- **Acceso**: gratuito sin registro
- **Licencia o términos**: CC BY-NC-SA 4.0 (pie de página OCW; https://ocw.mit.edu/terms/)
- **Última edición o actualización**: Fall 2023 en OCW (el sitio vivo del curso, dsg.csail.mit.edu/6.5830, no fue accesible el 2026-12-04; ver sección de movimientos)
- **Por qué cuenta**: alternativa MIT con licencia clara a 15-445 cuando se quiera una segunda perspectiva (incluye exámenes con soluciones).
- **Uso propuesto**: profundizar + práctica (labs SimpleDB)
- **Puntos de entrada**: labs de SimpleDB; lecture notes de indexing y transactions.

### MIT 6.046J Design and Analysis of Algorithms (OCW; equivale al actual 6.1220)
- **Institución o autor**: MIT (Erik Demaine, Srini Devadas)
- **URL**: https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/ — verificada 2026-12-04
- **Tipo**: curso con video + problem sets con soluciones
- **Cubre**: divide and conquer, randomización, programación dinámica avanzada, greedy, flujos, complejidad (NP), criptografía y teoría de números.
- **Prerrequisitos**: 6.006/6.1210.
- **Acceso**: gratuito sin registro
- **Licencia o términos**: CC BY-NC-SA 4.0 (pie de página OCW)
- **Última edición o actualización**: Spring 2015 (OCW)
- **Por qué cuenta**: MIT; el curso de "segundo nivel" de algoritmos con videos completos; complementa CS170 para quien quiera profundidad teórica.
- **Uso propuesto**: profundizar
- **Puntos de entrada**: lectures de DP, flows y NP-completeness; problem sets con soluciones.

### The Turing Way
- **Institución o autor**: comunidad The Turing Way (Alan Turing Institute)
- **URL**: https://book.the-turing-way.org/ — verificada 2026-12-04
- **Tipo**: libro abierto (guía comunitaria navegable por temas)
- **Cubre**: investigación reproducible: control de versiones, testing, CI, revisión, gestión de datos y entornos, colaboración abierta, ética, gobernanza de proyectos comunitarios.
- **Prerrequisitos**: ninguno especial.
- **Acceso**: gratuito sin registro
- **Licencia o términos**: CC BY 4.0 (declarada en el sitio: https://creativecommons.org/licenses/by/4.0/)
- **Última edición o actualización**: proyecto vivo continuo (DOI de versiones en Zenodo; ilustraciones 2024)
- **Por qué cuenta**: la guía de referencia para reproducibilidad; puente perfecto entre ingeniería de software clásica y buenas prácticas de ciencia de datos/ML (lo que ML-ING necesita en su área de ML).
- **Uso propuesto**: fuente para resúmenes + profundizar
- **Puntos de entrada**: guía "Reproducible Research" (entornos, version control, testing) y "Collaboration" (code review, GitHub).

### Software Design by Example (edición Python)
- **Institución o autor**: Greg Wilson (third-bit.com)
- **URL**: https://third-bit.com/sdxpy/ — verificada 2026-12-04
- **Tipo**: libro abierto (online) + código de ejemplos
- **Cubre**: diseño de software construyendo herramientas reales en 27 capítulos: intérprete, testing framework, linter, debugger, base de datos, VM, gestor de paquetes, profiling; apéndices de concurrencia, MapReduce, CRDTs, OAuth, DNS.
- **Prerrequisitos**: programar con soltura en Python.
- **Acceso**: gratuito sin registro
- **Licencia o términos**: texto CC BY-NC 4.0; código Hippocratic License 3.0 (página de licencia: https://third-bit.com/sdxpy/license/)
- **Última edición o actualización**: edición Python publicada en 2023 (existe edición JavaScript 2022: https://third-bit.com/sdxjs/)
- **Por qué cuenta**: Greg Wilson (fundador de Software Carpentry); es la mejor secuencia de ejercicios abierta para pasar de "saber programar" a "diseñar software".
- **Uso propuesto**: práctica (reconstruir las herramientas) + fuente para resúmenes
- **Puntos de entrada**: capítulos de testing, parser y debugger; apéndice de MapReduce.

### Software Carpentry (The Carpentries)
- **Institución o autor**: The Carpentries
- **URL**: https://software-carpentry.org/ — verificada 2026-12-04
- **Tipo**: taller o bootcamp (lecciones open source para talleres; también autoestudio)
- **Cubre**: lecciones introductorias de Unix shell, Git y GitHub, Python/R, testing básico y reproducibilidad para investigación.
- **Prerrequisitos**: ninguno.
- **Acceso**: gratuito sin registro (talleres organizados aparte)
- **Licencia o términos**: CC BY 4.0 para el contenido (https://software-carpentry.org/license/); código MIT
- **Última edición o actualización**: lecciones mantenidas continuamente (© 2026 The Carpentries)
- **Por qué cuenta**: el proyecto pionero (desde 1998) de alfabetización computacional práctica; sus lecciones son el estándar para talleres y la base de estilo de The Turing Way.
- **Uso propuesto**: fuente para resúmenes (nivel básico) + taller
- **Puntos de entrada**: lecciones "The Unix Shell", "Version Control with Git", "Programming with Python" (swcarpentry.github.io).

### Teaching Tech Together
- **Institución o autor**: Greg Wilson; Taylor & Francis, 2019
- **URL**: https://teachtogether.tech/ — verificada 2026-12-04
- **Tipo**: libro abierto (online; papel de pago)
- **Cubre**: cómo enseñar programación y tecnología: modelos mentales, carga cognitiva, diseño de ejercicios, formación de equipos, mantenimiento de materiales de curso.
- **Prerrequisitos**: ninguno (dirigido a quien va a enseñar).
- **Acceso**: gratuito sin registro
- **Licencia o términos**: CC BY-NC 4.0 (apéndice de licencia del libro: https://teachtogether.tech/en/index.html#s:license)
- **Última edición o actualización**: 2019 (edición en inglés y español)
- **Por qué cuenta**: el manual estándar para quien crea contenido didáctico de programación; directamente útil para el equipo de ML-ING al diseñar sus resúmenes y rutas.
- **Uso propuesto**: guía interna del equipo (no es contenido para la ruta del usuario)
- **Puntos de entrada**: capítulos sobre "mental models" y "exercise design".

### Research Software Engineering with Python
- **Institución o autor**: Irving, Hertweck, Johnston, Ostblom, Wickham, Wilson; CRC Press, 2021
- **URL**: https://third-bit.com/py-rse/ — verificada 2026-12-04 (la URL antigua merely-useful.tech/py-rse no resolvió DNS desde este entorno; repo: https://github.com/merely-useful/py-rse)
- **Tipo**: libro abierto (online) + código
- **Cubre**: buenas prácticas de software aplicadas a investigación: shell, Git/GitHub, automatización con Make, configuración, testing, manejo de errores, procedencia, empaquetado de paquetes Python.
- **Prerrequisitos**: Python básico.
- **Acceso**: gratuito sin registro
- **Licencia o términos**: contenido CC BY 4.0; código MIT (página del libro en third-bit.com/py-rse/ y repo)
- **Última edición o actualización**: libro publicado 2021; repo con mantenimiento continuo
- **Por qué cuenta**: la obra de referencia de "RSE" (research software engineering); conecta testing y empaquetado con ciencia de datos; las regalías del papel se donan a The Carpentries.
- **Uso propuesto**: fuente para resúmenes + práctica (proyecto Zipf)
- **Puntos de entrada**: capítulos de testing y de creación de paquetes Python.

### High Performance Browser Networking
- **Institución o autor**: Ilya Grigorik; O'Reilly, 2013
- **URL**: https://hpbn.co/ — verificada 2026-12-04
- **Tipo**: libro abierto (online gratuito; papel de pago)
- **Cubre**: redes para desarrolladores web: TCP, TLS, HTTP/1.1, HTTP/2, WebSocket, WebRTC, rendimiento de redes móviles.
- **Prerrequisitos**: saber programar; nociones básicas de redes ayudan.
- **Acceso**: gratuito sin registro
- **Licencia o términos**: CC BY-NC-ND 4.0 (declarada en el sitio, © 2013 Ilya Grigorik)
- **Última edición o actualización**: 2013 (algunos capítulos de protocolos han envejecido; HTTP/2 y TCP siguen vigentes)
- **Por qué cuenta**: el mejor libro gratuito sobre cómo el navegador y la red funcionan por dentro; imprescindible para el lado web de ML-ING.
- **Uso propuesto**: profundizar (capítulos selectos) + fuente para resúmenes de redes web
- **Puntos de entrada**: "Building blocks of TCP", "TLS", "HTTP/2".

### Use The Index, Luke
- **Institución o autor**: Markus Winand
- **URL**: https://use-the-index-luke.com/ — verificada 2026-12-04
- **Tipo**: libro abierto (online gratuito; el libro de pago es SQL Performance Explained)
- **Cubre**: indexación y tuning SQL para desarrolladores: B-tree internals, WHERE/JOIN/ORDER BY con índices, paginación, planes de ejecución, agnóstico de proveedor (Db2, MySQL, Oracle, PostgreSQL, SQL Server).
- **Prerrequisitos**: SQL básico.
- **Acceso**: gratuito sin registro
- **Licencia o términos**: no encontrada (copyright 2010–2026 Markus Winand, all rights reserved; contenido libre de leer online)
- **Última edición o actualización**: mantenida activamente (copyright hasta 2026)
- **Por qué cuenta**: la referencia de facto para que desarrolladores entiendan índices; complementa 15-445/CS186 con la práctica del día a día.
- **Uso propuesto**: fuente para resúmenes + profundizar
- **Puntos de entrada**: "Anatomy of an SQL Index", "Execute Plan Analysis" (3-min test).

### Design Patterns for Humans
- **Institución o autor**: Kamran Ahmed (repo transferido a la organización nilbuild)
- **URL**: https://github.com/kamranahmedse/design-patterns-for-humans — verificada 2026-12-04
- **Tipo**: guía o documentación (README de repo)
- **Cubre**: los 22 patrones de GoF explicados con analogías simples y ejemplos PHP 7.
- **Prerrequisitos**: programación OO básica.
- **Acceso**: gratuito sin registro
- **Licencia o términos**: CC BY 4.0 (enlace en el propio README)
- **Última edición o actualización**: estable (49k estrellas; transferido de kamranahmedse a nilbuild — la URL original sigue funcionando)
- **Por qué cuenta**: la explicación más corta y viral de design patterns; útil como pre-lectura antes de Refactoring.Guru.
- **Uso propuesto**: fuente para resúmenes ( versión rápida)
- **Puntos de entrada**: secciones "Creational" y "Structural".

### Microsoft REST API Guidelines
- **Institución o autor**: Microsoft
- **URL**: https://github.com/microsoft/api-guidelines — verificada 2026-12-04
- **Tipo**: guía o documentación (Guidelines.md + guías Azure y Graph)
- **Cubre**: diseño de APIs REST a escala: URL y métodos, versionamiento, errores, paginación, long-running operations, consistencia entre servicios.
- **Prerrequisitos**: experiencia básica consumiendo/diseñando APIs.
- **Acceso**: gratuito sin registro
- **Licencia o términos**: CC BY 4.0 (license.txt del repo)
- **Última edición o actualización**: rama vNext activa (~953 commits)
- **Por qué cuenta**: junto a la guía de Google, es la referencia práctica para diseñar APIs de productos; ambas citadas por casi todas las guías modernas de diseño de sistemas.
- **Uso propuesto**: fuente para resúmenes + profundizar
- **Puntos de entrada**: Guidelines.md, secciones de "Errors" y "Long Running Operations".

### Google API Design Guide
- **Institución o autor**: Google Cloud
- **URL**: https://cloud.google.com/apis/design (redirige a https://docs.cloud.google.com/apis/design) — verificada 2026-12-04
- **Tipo**: guía o documentación ("living document")
- **Cubre**: diseño orientado a recursos, métodos estándar y personalizados, errores, versionamiento y compatibilidad; los capítulos ahora referencian los AIPs (API Improvement Proposals, AIP-121, AIP-130ss).
- **Prerrequisitos**: experiencia básica con APIs REST/gRPC.
- **Acceso**: gratuito sin registro
- **Licencia o términos**: no encontrada (página sin declaración de licencia; aplica condiciones generales de Google)
- **Última edición o actualización**: documento vivo, actualizado (referencias a AIPs)
- **Por qué cuenta**: la contraparte de Microsoft para diseño de APIs; muy usado en diseño de servicios y sistemas de ML como API (serving).
- **Uso propuesto**: fuente para resúmenes
- **Puntos de entrada**: "Resource-Oriented Design", "Standard Methods", "Design Patterns".

### Documentación oficial de GitHub Actions
- **Institución o autor**: GitHub
- **URL**: https://docs.github.com/en/actions — verificada 2026-12-04
- **Tipo**: guía o documentación
- **Cubre**: workflows YAML, triggers, jobs y matrices, runners (hosted/self-hosted), secrets y OIDC, despliegues, migración desde otras CI.
- **Prerrequisitos**: Git y línea de comandos básicos.
- **Acceso**: gratuito sin registro
- **Licencia o términos**: contenido CC-BY 4.0 y código MIT (archivos LICENSE y LICENSE-CODE del repo fuente https://github.com/github/docs)
- **Última edición o actualización**: documentación viva (actualizada continuamente)
- **Por qué cuenta**: la guía práctica estándar de CI/CD para repos públicos; necesaria para las prácticas de testing/despliegue de la ruta.
- **Uso propuesto**: fuente para resúmenes + práctica
- **Puntos de entrada**: "Quickstart for GitHub Actions", "Understanding GitHub Actions", guías de migración.

### Documentación oficial de Docker
- **Institución o autor**: Docker, Inc.
- **URL**: https://docs.docker.com/ — verificada 2026-12-04
- **Tipo**: guía o documentación
- **Cubre**: Docker Engine, Build, Compose, Desktop, Hub/Scout, además de contenidos nuevos de IA (Model Runner, Sandboxes).
- **Prerrequisitos**: línea de comandos básica.
- **Acceso**: gratuito sin registro
- **Licencia o términos**: Apache-2.0 (LICENSE del repo fuente https://github.com/docker/docs; "Copyright 2013-2026 Docker, Inc.")
- **Última edición o actualización**: viva (2026)
- **Por qué cuenta**: la puerta de entrada estándar a contenedores; los contenedores son requisito de facto de MLOps (y aparecen en Full Stack Open parte 12 y en MLOps Zoomcamp).
- **Uso propuesto**: fuente para resúmenes + práctica
- **Puntos de entrada**: "Get Docker", guías "Docker Build" y "Docker Compose".

### Designing Data-Intensive Applications (libro de pago)
- **Institución o autor**: Martin Kleppmann; O'Reilly (2017)
- **URL**: https://dataintensive.net/ — verificada 2026-12-04
- **Tipo**: libro de pago
- **Cubre**: fundamentos de sistemas de datos: almacenamiento y recuperación, codificación, replicación, particionado, transacciones, consistencia y consenso, procesamiento batch y stream.
- **Prerrequisitos**: experiencia programando; ayuda conocer una BD y un message broker.
- **Acceso**: libro de pago (papel/ebook O'Reilly); TOC y póster gratuitos en el sitio
- **Licencia o términos**: libro comercial con copyright (sin licencia abierta); el sitio del autor no declara licencia para el contenido
- **Última edición o actualización**: 1.ª edición 2017. La 2.ª edición (con Chris Riccomini como coautor, ISBN O'Reilly 9781098119058) está anunciada y en early release en O'Reilly, pero el catálogo de O'Reilly bloqueó el acceso automatizado: **existencia de la 2.ª edición no confirmada en fuente primaria** el 2026-12-04; el sitio del autor todavía no la menciona.
- **Por qué cuenta**: el libro más citado de la década sobre el lado de datos de la ingeniería de software; base conceptual de todo MLOps.
- **Uso propuesto**: profundizar (recomendado a quien termine la ruta de sistemas distribuidos)
- **Puntos de entrada**: capítulos 5–9 (replicación, particionado, transacciones, consenso).

### A Philosophy of Software Design (libro de pago)
- **Institución o autor**: John Ousterhout (Stanford)
- **URL**: https://web.stanford.edu/~ouster/cgi-bin/book.php — verificada 2026-12-04
- **Tipo**: libro de pago (extracto gratuito: 2 capítulos nuevos + comparación con Clean Code, aposd2ndEdExtract.pdf)
- **Cubre**: gestión de complejidad, módulos profundos vs superficiales, interfaces estrechas, comentarios como control de complejidad; compara su filosofía con Clean Code.
- **Prerrequisitos**: haber mantenido código de tamaño medio o mayor.
- **Acceso**: libro de pago (Amazon paperback/ebook); extracto PDF gratuito
- **Licencia o términos**: libro comercial con copyright (sin licencia abierta); extracto distribuido por el autor
- **Última edición o actualización**: 2.ª edición, julio 2021 (sin 3.ª edición anunciada)
- **Por qué cuenta**: Ousterhout; la contraposición moderna a Clean Code; corto, directo y citadísimo en discusiones de diseño; sus ideas (deep modules) se enseñan en cursos tipo 6.102.
- **Uso propuesto**: profundizar
- **Puntos de entrada**: extracto gratuito (capítulos nuevos de la 2.ª ed.); capítulo 2 "The Nature of Complexity".

### The Pragmatic Programmer, 20th Anniversary Edition (libro de pago)
- **Institución o autor**: David Thomas y Andrew Hunt; The Pragmatic Bookshelf
- **URL**: https://pragprog.com/titles/tpp20/ — verificada 2026-12-04
- **Tipo**: libro de pago
- **Cubre**: filosofía y oficio del programador: DRY, orthogonality, tracer bullets, automatización, debugging sistemático, contratos de diseño, carrera profesional.
- **Prerrequisitos**: experiencia programando (al menos 1 año) para apreciarlo.
- **Acceso**: libro de pago (ebook PDF/EPUB/Kindle y papel)
- **Licencia o términos**: libro comercial con copyright (sin licencia abierta)
- **Última edición o actualización**: 20th Anniversary Edition, 2019
- **Por qué cuenta**: el libro de "cómo pensar como ingeniero de software" más recomendado de la historia; la edición 2019 está totalmente actualizada (lenguajes modernos, remote teams).
- **Uso propuesto**: profundizar
- **Puntos de entrada**: capítulos 1–3 (A Pragmatic Philosophy / Approach, y Basic Tools).

### Clean Code (libro de pago)
- **Institución o autor**: Robert C. Martin; Pearson/Prentice Hall
- **URL**: https://www.informit.com/store/clean-code-a-handbook-of-agile-software-craftsmanship-9780132350884 — verificada 2026-12-04
- **Tipo**: libro de pago
- **Cubre**: nomenclatura, funciones pequeñas, comentarios, formateo, manejo de errores, límites, tests unitarios y clases, con caso de estudio de refactorización (Java).
- **Prerrequisitos**: programación en un lenguaje OO (los ejemplos son Java).
- **Acceso**: libro de pago (libro, eBook EPUB/PDF, audiolibro)
- **Licencia o términos**: libro comercial con copyright (sin licencia abierta)
- **Última edición o actualización**: 1.ª edición, 2008 (la página de Pearson no registra edición actualizada)
- **Por qué cuenta**: clásico histórico de higiene de código; hoy conviene leerlo contrapuesto con A Philosophy of Software Design (que discute sus consejos sobre métodos largos y comentarios).
- **Uso propuesto**: profundizar (con lectura crítica)
- **Puntos de entrada**: capítulos 2 (Meaningful Names), 3 (Functions) y 9 (Unit Tests).

### Full Stack Deep Learning 2022 (edición cerrada, materiales abiertos)
- **Institución o autor**: Charles Frye, Sergey Karayev, Josh Tobin
- **URL**: https://fullstackdeeplearning.com/course/2022/ — verificada 2026-12-04
- **Tipo**: curso con video (YouTube) + labs
- **Cubre**: ciclo de vida completo de proyectos de DL: setup e infraestructura, troubleshooting y testing, gestión de datos, deployment, continual learning, foundation models, equipos y ética; labs guiados (W&B, testing, deployment, monitoring).
- **Prerrequisitos**: deep learning básico (CNNs/Transformers, PyTorch).
- **Acceso**: gratuito sin registro ("All the lecture and lab material is free forever")
- **Licencia o términos**: no encontrada en la página del curso (los repos de GitHub asociados tienen sus licencias individuales)
- **Última edición o actualización**: 2022 (última edición del curso)
- **Por qué cuenta**: aunque anterior a 2023, sigue siendo la mejor panorámica gratuita del "full stack" de DL para programadores; enlaza con Kästner y MLOps Zoomcamp.
- **Uso propuesto**: profundizar + fuente para resúmenes
- **Puntos de entrada**: lectures de "Testing and Troubleshooting" y "Data Management"; labs 4–8.

## Recursos nuevos (2023–2026)

Estos no son clásicos consolidados; son cursos o materiales creados o renovados en 2023–2026. Mismos campos que arriba.

### Stanford CS336 Language Modeling from Scratch (2025)
- **Institución o autor**: Stanford (Tatsunori Hashimoto, Percy Liang)
- **URL**: http://cs336.stanford.edu/spring2025/ — verificada 2026-12-04 (sitio archivado; la página principal indica que existe una oferta más reciente)
- **Tipo**: notas de clase (lectures ejecutables en Python) + assignments en GitHub
- **Cubre**: construir un LLM completo desde cero: tokenización (BPE), arquitectura Transformer en PyTorch, kernels GPU con Triton (FlashAttention-2), paralelismo distribuido, scaling laws, datos (Common Crawl), inferencia y alineamiento (SFT, RLHF/RLVR, DPO).
- **Prerrequisitos**: Python sólido, deep learning (CS229/CS224N nivel) y sistemas básicos; cálculo, álgebra lineal y probabilidad.
- **Acceso**: gratuito sin registro (5 assignments públicos con leaderboards; compute de nube a cargo del estudiante, ~$2–3/h por H100 para autoestudio)
- **Licencia o términos**: no encontrada (material público sin declaración de reuso)
- **Última edición o actualización**: Spring 2025 (ofertas posteriores anunciadas en la página del curso)
- **Por qué cuenta**: el curso nuevo (2024–2025) más comentado para programadores que quieren entender un LLM como ingenieros de sistemas, no solo como usuarios; assignments estilo lab de sistemas aplicados a ML.
- **Uso propuesto**: práctica (assignments 1–2: Basics y Systems) + profundizar
- **Puntos de entrada**: Assignment 2 (Systems: Triton/kernels), Assignment 3 (Scaling laws).

### Machine Learning Systems (mlsysbook.ai)
- **Institución o autor**: Vijay Janapa Reddi (Harvard University); MIT Press (Vol. I 2026)
- **URL**: https://mlsysbook.ai/ — verificada 2026-12-04
- **Tipo**: libro abierto (serie online) + material didáctico (TinyTorch, kits de hardware)
- **Cubre**: ingeniería de sistemas de ML de arriba abajo: optimización de hardware, entrenamiento e inferencia eficientes, escalado distribuido (Vol. II), agentes (Vol. III, en preparación); incluye TinyTorch, un mini-framework que se construye desde cero.
- **Prerrequisitos**: Python y nociones de deep learning.
- **Acceso**: gratuito sin registro (open access)
- **Licencia o términos**: CC BY-NC-SA 4.0 (© 2024–2026 Harvard University, declarada en el sitio)
- **Última edición o actualización**: proyecto activo 2024–2026; Vol. I con edición MIT Press 2026; Vol. II en preview; Vols. III–IV en preparación
- **Por qué cuenta**: el único libro abierto que une hardware, sistemas y ML con enfoque "principles-first"; actualiza el género para la era de LLMs y agentes; comunidad enorme (30k+ estrellas en GitHub).
- **Uso propuesto**: fuente para resúmenes + práctica (TinyTorch)
- **Puntos de entrada**: Vol. I caps. de "ML systems lifecycle" y "optimization"; TinyTorch como serie de ejercicios.

### MIT 6.1040 Software Construction Studio (2025–2026)
- **Institución o autor**: MIT EECS
- **URL**: https://61040-fa25.github.io/ — verificada 2026-12-04 (edición Fall 2026: https://61040.github.io/fa26)
- **Tipo**: notas de clase + assignments (studio, proyecto en equipo)
- **Cubre**: diseño de software con concept design (modelo de Daniel Jackson, essenceofsoftware.com), UX, y uso de LLMs y agentes de IA en diseño y código; curso explícitamente experimental sobre herramientas de IA.
- **Prerrequisitos**: experiencia de programación (secuencia introductoria de MIT).
- **Acceso**: gratuito sin registro
- **Licencia o términos**: no encontrada
- **Última edición o actualización**: Fall 2026
- **Por qué cuenta**: el curso universitario más reciente que integra formalmente IA generativa en el proceso de construcción de software; su material de "concept design" es la mejor introducción abierta a diseñar sistemas con IA de forma disciplinada.
- **Uso propuesto**: fuente para resúmenes (módulo "diseño con IA") + práctica
- **Puntos de entrada**: notas de concept design; preps de recitaciones; schedule Fall 2026.

### Made With ML — MLOps Course (by Anyscale)
- **Institución o autor**: Goku Mohandas / Anyscale
- **URL**: https://madewithml.com/courses/mlops/ — verificada 2026-12-04
- **Tipo**: interactivo (lecciones online) + repo GitHub ejecutable
- **Cubre**: diseño de productos con ML, preparación de datos, entrenamiento y tuning, testing (código/datos/modelos), reproducibilidad, despliegue de jobs y servicios, CI/CD y monitorización.
- **Prerrequisitos**: Python sólido y ML básico.
- **Acceso**: gratuito sin registro (cohortes en vivo aparte; promociona créditos de Anyscale)
- **Licencia o términos**: MIT (LICENSE del repo https://github.com/GokuMohandas/Made-With-ML); el sitio no declara licencia para el texto
- **Última edición o actualización**: sitio vivo (© 2025 Anyscale, Inc.; material citado con versión 2023)
- **Por qué cuenta**: el curso de MLOps "desde el lado de software" más completo y elegante que hay abierto; todo el código está versionado y desplegado en la nube dentro del curso.
- **Uso propuesto**: práctica (seguir el repo lección a lección) + fuente para resúmenes
- **Puntos de entrada**: lecciones de "Testing", "CI/CD" y "Monitoring".

### MLOps Zoomcamp (DataTalks.Club)
- **Institución o autor**: DataTalks.Club (Alexey Grigorev et al.)
- **URL**: https://github.com/DataTalksClub/mlops-zoomcamp — verificada 2026-12-04
- **Tipo**: curso con video (YouTube, pre-grabado) + homeworks y proyecto final
- **Cubre**: experiment tracking (MLflow), orquestación de pipelines, model deployment (batch, streaming, web), monitorización (Evidently, Prometheus, Grafana), best practices (testing, CI/CD con GitHub Actions, Terraform), proyecto end-to-end.
- **Prerrequisitos**: Python y ML básico (regresión/scikit-learn).
- **Acceso**: gratuito sin registro (self-paced con homework autocorregido; certificado solo en cohortes en vivo)
- **Licencia o términos**: no encontrada (el FAQ dice "free and open-source", pero el repo no incluye archivo LICENSE)
- **Última edición o actualización**: cohorte 2025 realizada; **sin cohortes en vivo previstas para 2026** (materiales siguen abiertos)
- **Por qué cuenta**: la ruta de MLOps más práctica y accesible en español-friendly (comunidad internacional); complementa Made With ML con videos y homeworks guiados.
- **Uso propuesto**: práctica (homeworks y proyecto final) + fuente para resúmenes
- **Puntos de entrada**: módulos 2 (MLflow) y 6 (best practices con GitHub Actions).

### Large Language Model Agents MOOC (Berkeley RDI)
- **Institución o autor**: UC Berkeley RDI (Dawn Song; co-instructora Xinyun Chen, Google DeepMind)
- **URL**: https://llmagents-learning.org/f24 — verificada 2026-12-04 (la raíz del sitio redirige a la edición sp25)
- **Tipo**: curso con video (YouTube) + slides y quizzes
- **Cubre**: agentes con LLMs: razonamiento y planificación, uso de herramientas, infraestructura de agentes, RAG, generación de código, agentes multimodales, evaluación, safety, multi-agente; 12 clases con invitados (Percy Liang, Jim Fan, etc.).
- **Prerrequisitos**: ML/LLMs básicos.
- **Acceso**: gratuito con registro opcional (MOOC abierto; certificado opcional de 5 niveles; se puede auditar solo con videos)
- **Licencia o términos**: no encontrada (slides y videos públicos sin declaración de reuso)
- **Última edición o actualización**: Fall 2024 finalizada; edición Spring 2025 en el sitio (iteraciones continuas 2024–2025)
- **Por qué cuenta**: el primer MOOC universitario completo sobre agentes LLM; para el público de ML-ING define el vocabulario de la capa de "software para IA" más nueva.
- **Uso propuesto**: fuente para resúmenes (módulo de agentes) + profundizar
- **Puntos de entrada**: clases de "Reasoning and Planning" y "Infrastructure for Agents" (slides PDF públicos).

### System Design 101 (ByteByteGo)
- **Institución o autor**: ByteByteGoHq (Alex Xu et al.)
- **URL**: https://github.com/ByteByteGoHq/system-design-101 — verificada 2026-12-04
- **Tipo**: guía o documentación (repo de guías visuales)
- **Cubre**: diagramas y explicaciones cortas de API protocols, casos reales (Netflix, Uber, Discord), BD y almacenamiento, caché, microservicios, DevOps/CI-CD, seguridad, fundamentos de redes.
- **Prerrequisitos**: ninguno especial.
- **Acceso**: gratuito sin registro
- **Licencia o términos**: CC BY-NC-ND 4.0 (LICENSE del repo)
- **Última edición o actualización**: 2023–2026 (repo vivo, 91k+ estrellas)
- **Por qué cuenta**: recurso nuevo (nació en 2023) que cubre diseño de sistemas con visuales de calidad; excelente para los resúmenes ilustrados de ML-ING (respetando su licencia NC-ND: citar, no adaptar).
- **Uso propuesto**: fuente para resúmenes (como referencia visual; sin derivados por su NC-ND)
- **Puntos de entrada**: secciones "Communication protocols" y "Real-world case studies".

## Movimientos, renombrados y enlaces caídos

- **MIT 6.1020 → 6.102**: el sitio del curso ya no está en `web.mit.edu/6.1020/www/` (404). La URL vigente es **https://mit.edu/6.102**, que sirve la edición actual (Spring 2026). El nombre sigue siendo "Software Construction". Además, desde ~2024 existe **6.1040 "Software Construction Studio"** como continuación del proyecto final de 6.1020.
- **MIT 6.5840** (ex 6.824): sitio en **https://pdos.csail.mit.edu/6.824/** aunque el curso ya se llama 6.5840 (edición Spring 2026 publicada).
- **MIT 6.1810** (ex 6.828/6.S081): sitio en **https://pdos.csail.mit.edu/6.828/** (edición Fall 2026 publicada).
- **MIT 6.5830** (ex 6.830/6.814): el sitio histórico **db.csail.mit.edu** está inaccesible desde este entorno (conexión rechazada), y la página actual según buscadores sería **dsg.csail.mit.edu/6.5830** (Data Systems Group), que tampoco respondió el 2026-12-04 (curl y fetch: conexión rechazada). **Estado: sitio actual no verificado**. Se verificó en su lugar la edición **6.5830 Fall 2023 en MIT OCW** (CC BY-NC-SA 4.0), que sigue siendo la fuente abierta estable de este curso.
- **Renumeración MIT EECS (2023)**: 6.006 → **6.1210** y 6.046J → **6.1220**. OCW todavía no publica páginas bajo los nuevos números; los materiales abiertos vigentes siguen en las páginas de 6.006 (Spring 2020) y 6.046J (Spring 2015). Igualmente, 6.0001/6.0002 → 6.100A/6.100B; OCW publica el contenido como **6.100L (Fall 2022)**, que contiene el material de 6.100A más sesiones extra (la página de 6.100A en OCW no existe; 404).
- **CMU 17-445/17-645**: renombrado de "Software Engineering for AI-Enabled Systems" a **"Machine Learning in Production / AI Engineering"** (se amplió a 17-745/11-695). Sitio actual: https://ckaestne.github.io/seai/ (el sitio antiguo ckaestne.github.io/se4ai devuelve 404). Última edición pública completa: **Spring 2023** (https://mlip-cmu.github.io/s2023/); repo con materiales Fall 2022 licenciado CC BY-SA 4.0.
- **CMU 15-440/15-640 Distributed Systems**: la URL histórica **www.cs.cmu.edu/~15440** devuelve 404 y no existe un sitio público estable reciente (las ofertas recientes están en Canvas, interno de CMU). **Estado: no verificado** — no se pudo verificar ningún sitio oficial actual con materiales abiertos. Para sistemas distribuidos se recomienda 6.5840 y CS162.
- **Berkeley CS169 → CS169A** con sitio nuevo **https://cs169.org** (cs169.berkeley.edu inaccesible/conexión rechazada). El sitio añade una política explícita que prohíbe publicar soluciones y **usar los materiales para entrenar modelos de IA públicos** — relevante para las reglas de uso de ML-ING.
- **CS61B**: cs61b.org es una SPA que no expone contenido a fetchers; el contenido real está por semestre en **datastructur.es** (verificado https://fa26.datastructur.es/ para Fall 2026; inst.eecs.berkeley.edu/~cs61b ahora pide login CAS).
- **Stanford CS110**: el sitio oficial **web.stanford.edu/class/cs110** muestra **Winter 2022** como última oferta pública; el curso sigue en el catálogo activo de Stanford. Tratar el material como vigente pero sin soporte reciente.
- **Stanford CS144**: cs144.stanford.edu redirige (307) a **web.stanford.edu/class/cs144** (SPA); el sitio operativo con labs es **https://cs144.github.io/** (verificado, Fall 2026, instructor Keith Winstein).
- **google/eng-practices**: el repositorio fue **archivado el 21-11-2025** (solo lectura). El sitio https://google.github.io/eng-practices/ sigue activo y la licencia es CC BY 3.0.
- **OWASP Top 10**: owasp.org/Top10/ redirige (308) a top10.owasp.org, que ahora sirve **Top 10:2025** (la 2021 quedó SUPERSEDED). URL del contenido 2025: https://owasp.org/Top10/2025/.
- **Patterns.dev**: **no verificado** — el dominio patterns.dev/www.patterns.dev no resolvió DNS desde este entorno (curl, WebFetch y web reader) y el repo anterior (github.com/patterns-dev/patterns.dev) devuelve 404. Posible migración de infraestructura del proyecto; revisar en una próxima pasada.
- **merely-useful.tech/py-rse**: **no verificado** (DNS no resuelve desde este entorno). El libro sigue vivo en **https://third-bit.com/py-rse/** (verificado, CC BY 4.0 + MIT) y el repo https://github.com/merely-useful/py-rse está activo (MIT para el repo).
- **Design Patterns for Humans**: el repo original de kamranahmedse ahora aparece bajo la organización **nilbuild** (transferencia; la URL anterior sigue funcionando). Contenido estable, CC BY 4.0.
- **DDIA 2.ª edición**: anunciada en early release de O'Reilly (ISBN 9781098119058, coautor Chris Riccomini), pero el catálogo de O'Reilly devolvió 403 al fetch automatizado y el sitio oficial dataintensive.net aún no la menciona. **No confirmada en fuente primaria**; revisar antes de citar su fecha de publicación.

## Vacíos

- **Testing de software moderno como curso universitario abierto**: no se encontró (2023–2026) un curso abierto y de alta calidad centrado en testing para programadores con licencia clara; el mejor material sigue siendo disperso: capítulos de Software Engineering at Google, los labs de 15-213/CS162, los homeworks de testing de Full Stack Open y Made With ML, y las guías de OWASP para seguridad.
- **Guía abierta actualizada de revisión de código con IA**: las guías de Google (eng-practices, CC BY 3.0) son de 2016–2021 y el repo está archivado; el material nuevo sobre cómo revisar código escrito con/asistido por LLMs está disperso en el curso 17-445 (CMU) y 6.1040 (MIT), sin una guía standalone abierta equivalente.
- **Diseño de sistemas para LLMs/RAG a nivel infraestructura**: CS336 cubre construir modelos, pero no hay (aún) un curso abierto consolidado sobre arquitectura de aplicaciones LLM (RAG, evaluación, serving) comparable a 6.5840 para distribuidos; los cheatsheets de OWASP sobre LLM empiezan a cubrir solo la parte de seguridad.
- **MLOps en español con licencia abierta**: los mejores recursos (Made With ML, MLOps Zoomcamp, Kästner) están en inglés; la versión en español de OWASP Top 10:2025 está en curso, pero no hay un recurso abierto de MLOps en español verificable con licencia clara.
- **Seguridad de la cadena de suministro de ML** (pypi/huggingface, modelos de terceros): OWASP Top 10:2025 A03 y las cheat sheets de LLM lo tocan, pero no existe aún un curso/guía abierto completo y verificable sobre ese cruce.

## Tu recomendación

Si tuviera que montar la ruta sí o sí, incluiría estos 9, en este orden:

1. **The Missing Semester (MIT)** — primeras semanas: herramientas que todo programador usa mal y que ML-ING necesita de inmediato; edición 2026 con IA.
2. **MIT 6.102 Software Construction** — el corazón del "diseñar bien": especificaciones, testing, code review en TypeScript con práctica real.
3. **Software Engineering at Google + eng-practices** — la capa de oficio profesional (testing culture, CI, code review) en lectura libre CC licenciada.
4. **Refactoring.Guru (en español) + Pro Git (español)** — los dos recursos con traducción completa: cubren el día a día (refactorizar, versionar) respetando la propuesta de valor en español.
5. **Full Stack Open** — práctica end-to-end con testing, CI/CD y Docker: convierte teoría en portafolio.
6. **CMU 15-445 + System Design Primer** — bases de datos por dentro y diseño de sistemas a escala: lo que piden los roles de datos/ML.
7. **OSTEP + MIT 6.5840** — sistemas operativos y distribuidos (labs xv6 y Raft): la infraestructura sobre la que corre todo ML serio.
8. **CMU 17-445 (Kästner, CC BY-SA)** — el puente ingeniería de software → ML: testing de modelos, deployment y monitorización, el esqueleto natural del tramo MLOps de la ruta.
9. **Machine Learning Systems (Harvard, CC BY-NC-SA) + OWASP Top 10:2025** — cierre moderno: sistemas de ML eficientes (TinyTorch) y seguridad de la cadena de suministro, los dos temas que distinguen a ML-ING en 2026.

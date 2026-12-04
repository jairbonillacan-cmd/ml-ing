# Plan de recursos de ML-ING

_Fecha: 2026-12-04. Versión 1. Se apoya en la investigación de `docs/research/`: 188 fichas en cuatro áreas._

## 1. Propósito y supuestos

Este plan decide qué recursos de universidades prestigiosas y qué recursos nuevos entran en ML-ING, y cómo se organizan en rutas de aprendizaje. Se apoya en cuatro archivos de investigación, uno por área, donde cada recurso se verificó contra su fuente oficial (URL, edición y licencia):

- `docs/research/recursos-fundamentos.md`
- `docs/research/recursos-ml.md`
- `docs/research/recursos-ia.md`
- `docs/research/recursos-ingenieria-software.md`

El plan resume y jerarquiza; el detalle de cada recurso está en esos archivos.

**Supuestos de trabajo.** Revísalos, porque cambian el resultado:

| # | Supuesto | Por qué |
|---|---|---|
| A | El público del piloto ya sabe programar y quiere entrar a ML e IA. | Permite saltar la introducción a programar y llegar rápido a los modelos y sus aplicaciones, que es donde está el material universitario abierto de mayor calidad. |
| B | Interfaz y resúmenes en español; las fuentes se enlazan en su idioma original. | La investigación no encontró recursos abiertos de calidad en español, salvo casos aislados. Es justo el hueco que llena ML-ING. |
| C | Una ruta piloto desarrollada en detalle; las demás, solo con su estructura. | Permite validar la propuesta (resumen breve, práctica, profundización opcional, progreso) antes de producir todo el contenido. |

## 2. Las tres capas de cada tema

Cada tema de una ruta se apoya en las mismas tres capas. Todo recurso del catálogo cumple una o varias funciones:

| Capa | Qué ve el estudiante | De dónde sale | Función del recurso |
|---|---|---|---|
| **Resumen** | Un texto breve en español: de qué va el tema, sus ideas clave y para qué sirve. | Texto propio, escrito a partir de las fuentes marcadas para resumir. | `resumen` |
| **Práctica** | Un ejercicio o mini-proyecto con criterios de logro. | Ejercicio propio, o uno existente enlazado cuando su licencia lo permite. | `práctica` |
| **Profundizar** | Una lista ordenada de fuentes con puntos de entrada concretos (qué lecciones, qué capítulos) y tiempo estimado. | Recursos marcados para profundizar. | `profundizar` |

La idea de fondo del proyecto es que aprender resulte sencillo y que profundizar sea una opción. Por eso cada tema tiene que funcionar con el resumen y la práctica solos, sin que el estudiante necesite abrir ninguna fuente.

## 3. Criterios de selección

Un recurso entra en el catálogo si cumple las seis condiciones:

1. **Fuente primaria verificada.** URL oficial (universidad, repositorio o sitio del autor) abierta y comprobada, con su fecha en `últimaVerificación`.
2. **Prestigio comprobable**, de una de dos formas: universidad o institución de primer nivel, o autor reconocido en el campo. Un recurso nuevo sin ese respaldo entra solo si muestra adopción real y mantenimiento.
3. **Acceso gratuito.** Se admite el registro gratuito. No entra un recurso cuyo único acceso sea de pago; los libros de pago se citan como ampliación opcional.
4. **Vigencia.** Edición o mantenimiento recientes. Un recurso antiguo entra solo si sus fundamentos siguen siendo válidos, y se marca como «clásico».
5. **Aprovecha saber programar.** Tiene código, ejercicios, laboratorios o proyectos, o su nivel da por sabida la programación.
6. **Cumple una función clara** en alguna de las tres capas.

**Qué queda fuera:** enlaces caídos, contenido retirado por su autor, cursos cuyo material ya no está disponible y recursos desactualizados para el tema. Algunos se citan como antecedentes históricos, nunca como eje de una ruta.

**Tres niveles de uso dentro de una ruta:**

- **Núcleo:** la espina dorsal del módulo. Como máximo tres recursos por módulo.
- **Ampliación:** profundización opcional para quien quiera más.
- **Referencia:** para consultar un tema puntual, no para seguirlo de principio a fin.

## 4. Licencias y reglas de uso

Enlazar y escribir resúmenes propios siempre se puede. Lo que cambia según la licencia es adaptar o traducir material ajeno. La investigación encontró cuatro situaciones:

| Situación | Ejemplos verificados | Qué se puede hacer |
|---|---|---|
| **Licencia permisiva** (MIT, Apache 2.0, CC BY, CC BY-SA) | d2l.ai (texto CC BY-SA 4.0), notas de CS231n (MIT), MIT 6.S191 (MIT), MLU-Explain (CC BY-SA 4.0), cursos de Hugging Face (Apache 2.0 o MIT), asignaciones de CS336 (MIT), Made With ML y currículos de Microsoft (MIT), Prompt Engineering Guide y OpenAI Cookbook (MIT) | Adaptar y traducir con atribución. Con CC BY-SA, lo derivado se comparte con la misma licencia. |
| **Licencia no comercial** (CC BY-NC, NC-SA, NC-ND) | MIT OpenCourseWare y CS50 (CC BY-NC-SA), Understanding Deep Learning y Probabilistic Machine Learning (CC BY-NC-ND), The Illustrated Transformer (CC BY-NC-SA), cursos de Anthropic (CC BY-NC 4.0), The Little Book of Deep Learning (CC no comercial) | Adaptar solo si ML-ING no tiene uso comercial. Los ND no admiten obras derivadas: solo enlazar. |
| **Sin licencia declarada** | La mayoría de sitios de cursos de Stanford, Berkeley y CMU; notas de CS229; fast.ai; los Zoomcamps | Solo enlazar y escribir resúmenes propios. No copiar diapositivas, texto o imágenes, ni readaptar tareas. |
| **De pago** | Designing Machine Learning Systems, Designing Data-Intensive Applications, AI Engineering | Citar como ampliación opcional. No reproducir contenido. |

**Reglas:**

1. Todo recurso se enlaza a su fuente oficial y se atribuye: institución o autor, nombre y edición o año.
2. Los resúmenes son texto propio. No son traducciones ni paráfrasis cercanas de la fuente.
3. Traducir o adaptar material, tareas incluidas, solo con licencia permisiva. Con licencia no comercial, solo mientras el producto no sea comercial.
4. No se alojan ni se incrustan PDF, diapositivas ni vídeos de terceros: se enlazan.
5. La app guarda de cada recurso solo metadatos y texto propio: nombre, institución, URL, licencia, función, puntos de entrada y fecha de verificación.
6. Cada recurso lleva `últimaVerificación` y los enlaces se revisan cada trimestre.

7. Si una fuente restringe el uso de sus materiales con IA, se enlaza y no se usa para generar resúmenes. La investigación no revisó esa política de forma sistemática, así que hay que comprobarla en cada fuente antes de usarla para resúmenes. Primer caso confirmado: CS169A de Berkeley prohíbe subir sus materiales a sitios públicos o comerciales y usarlos para entrenar modelos de IA públicos.

Estas reglas son criterios de trabajo, no asesoría legal. Antes de un lanzamiento comercial conviene revisarlas con un abogado.

## 5. Mapa de recursos por área

La investigación dejó 188 fichas en los cuatro archivos de `docs/research/`; algunos recursos aparecen en más de un área. Abrí yo mismo una muestra de más de 80 direcciones y archivos de licencia de los cuatro frentes, y todas coincidieron con lo reportado. Hice un ajuste: CS188 se enlaza a su sitio raíz, porque la dirección del semestre que verificó la investigación ya es un archivo.

Cada área trae su **núcleo** en una tabla y su **ampliación** en una lista. El detalle completo (puntos de entrada, última edición, restricciones de acceso) está en el archivo de investigación de cada área.

**Cómo leer las tablas.** Uso: **R** fuente para resúmenes, **P** práctica, **D** profundizar. Salvo indicación, el acceso es gratuito y sin registro.

### 5.1 Fundamentos

Área transversal: matemáticas, probabilidad y estadística, Python y entorno de trabajo. Da apoyo al resto de rutas.

| Recurso | Institución o autor | Qué aporta | Licencia | Uso |
|---|---|---|---|---|
| [Mathematics for Machine Learning](https://mml-book.github.io/) | Deisenroth, Faisal y Ong (UCL, Imperial College) | Álgebra lineal, cálculo vectorial, probabilidad y optimización, con notebooks | No declarada | R, D, P |
| [Essence of Linear Algebra](https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab) y [Essence of Calculus](https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr) | Grant Sanderson (3Blue1Brown) | Intuición visual de los conceptos que más cuestan | No declarada | R |
| [Interactive Linear Algebra](https://textbooks.math.gatech.edu/ila/) | Margalit y Rabinoff (Georgia Tech) | Texto interactivo con figuras manipulables y ejercicios | GFDL | R, P, D |
| [Introduction to Probability](https://ocw.mit.edu/courses/res-6-012-introduction-to-probability-spring-2018/) y [6.041SC](https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/) | John Tsitsiklis (MIT) | Probabilidad en clases cortas, con ejercicios y exámenes resueltos | CC BY-NC-SA 4.0 | R, P, D |
| [An Introduction to Statistical Learning, edición Python](https://www.statlearning.com/) | James, Witten, Hastie, Tibshirani y Taylor | Estadística aplicada al ML, con laboratorios en Python | Todos los derechos reservados (PDF gratuito) | R, P, D |
| [Seeing Theory](https://seeing-theory.brown.edu/es.html) | Brown University | Probabilidad e inferencia interactivas; versión en español | Apache 2.0 (código) | R, P |
| [MLU-Explain](https://mlu-explain.github.io/) | Amazon Machine Learning University | Visualizaciones interactivas de regresión, validación, árboles y sesgo-varianza | CC BY-SA 4.0 | R |
| [The Missing Semester of Your CS Education](https://missing.csail.mit.edu/) | MIT | Shell, Git, depuración, empaquetado y programación con agentes (edición 2026) | CC BY-NC-SA | R, P |
| [Python Data Science Handbook](https://jakevdp.github.io/PythonDataScienceHandbook/) | Jake VanderPlas | NumPy y pandas en notebooks; partes de pandas están desactualizadas | Código MIT; texto CC BY-NC-ND | R, P |
| [Scientific Python Lectures](https://lectures.scientific-python.org/) | Comunidad Scientific Python | NumPy, Matplotlib, SciPy y scikit-learn (edición 2025) | CC BY 4.0 | R, P |
| [PyTorch: A 60 Minute Blitz](https://docs.pytorch.org/tutorials/beginner/deep_learning_60min_blitz.html) y [Learn PyTorch for Deep Learning](https://www.learnpytorch.io/) | PyTorch; Daniel Bourke | Primer laboratorio de deep learning con código actual | BSD 3-Clause; MIT | P |
| [Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course) | Google | Introducción práctica al ML, con módulos nuevos sobre LLMs | CC BY 4.0 | R, P |
| [Dive into Deep Learning](https://d2l.ai/), parte «Mathematics for Deep Learning» | Zhang, Lipton, Li y Smola | Matemáticas para redes neuronales con notebooks ejecutables | Texto CC BY-SA 4.0 | R, P |

Ampliación y referencia: MIT 18.06 y 18.06SC Linear Algebra (Gilbert Strang; CC BY-NC-SA); Linear Algebra Done Right, 4.ª edición (Axler; CC BY-NC 4.0); MIT 18.650 Statistics for Applications (CC BY-NC-SA); The Elements of Statistical Learning (© Springer; PDF permitido por el editor); Book of Proof (Hammack; CC BY-NC-ND 4.0; dirección nueva: richardhammack.github.io/BookOfProof); Stanford CS109 (notas públicas; sin licencia); Learning Data Science (Berkeley; CC BY-NC-ND 4.0); Python for Data Analysis, 3.ª edición (McKinney; el texto no permite copia, el código es MIT); CS50P de Harvard (CC BY-NC-SA) y Python for Everybody de la Universidad de Michigan (CC BY 4.0) como refuerzo de Python; Kaggle Learn (registro gratuito; verificación parcial porque el sitio se renderiza con JavaScript).

### 5.2 Machine Learning

| Recurso | Institución o autor | Qué aporta | Licencia | Uso |
|---|---|---|---|---|
| [Neural Networks: Zero to Hero](https://karpathy.ai/zero-to-hero.html) | Andrej Karpathy | Construir backpropagation, un modelo de lenguaje y un GPT desde cero, en código | Código MIT; vídeos sin licencia declarada | P, D |
| [Practical Deep Learning for Coders](https://course.fast.ai/) y [fastbook](https://github.com/fastai/fastbook) | Jeremy Howard y Rachel Thomas (fast.ai) | Deep learning que da resultados útiles el primer día | Código y notebooks GPL 3.0 | P, R |
| [Dive into Deep Learning](https://d2l.ai/) | Zhang, Lipton, Li y Smola | Libro de ML y deep learning con notebooks en PyTorch y JAX | Texto CC BY-SA 4.0 | R, P, D |
| [CS229 Course Notes](https://cs229.stanford.edu/main_notes.pdf) y [clases de Andrew Ng (2018)](https://www.youtube.com/playlist?list=PLoROMvodv4rMiGQp3WXShtMGgzqpfVfbU) | Stanford | Teoría del ML clásico; el sitio actual del curso pide cuenta de Stanford | No declarada | R, D |
| [CS231n notes](https://cs231n.github.io/) | Stanford | Clasificación, backpropagation y redes convolucionales | MIT | R, P |
| [MIT 6.S191: Introduction to Deep Learning](https://introtodeeplearning.com/) | Alexander y Ava Amini (MIT) | Deep learning moderno (transformers, difusión, LLMs) con laboratorios; edición 2026 | MIT | R, P |
| [Machine Learning Specialization](https://www.deeplearning.ai/courses/machine-learning-specialization/) | Andrew Ng (DeepLearning.AI y Stanford Online) | Introducción clásica al ML con laboratorios | Sin licencia de contenido; auditoría gratuita con registro en Coursera, certificado de pago | R, P |
| [The Little Book of Deep Learning](https://fleuret.org/lbdl/) | François Fleuret (Universidad de Ginebra) | Síntesis breve y rigurosa de deep learning (v1.3, 2026) | CC no comercial | R, D |
| [Understanding Deep Learning](https://udlbook.github.io/udlbook) | Simon Prince | Libro de referencia moderno, con notebooks | CC BY-NC-ND 4.0 | R, D |
| [A Neural Network Playground](https://playground.tensorflow.org/) | Google y TensorFlow | Entrenar una red pequeña en el navegador para ganar intuición | Apache 2.0 | P |
| [ML Zoomcamp](https://github.com/DataTalksClub/machine-learning-zoomcamp) y [MLOps Zoomcamp](https://github.com/DataTalksClub/mlops-zoomcamp) | DataTalksClub | Ingeniería de ML de punta a punta, con tareas y proyecto | No declarada | P, R |
| [Made With ML](https://madewithml.com/) | Goku Mohandas | Diseño, desarrollo y despliegue de sistemas de ML | MIT (repositorio) | R, P |
| [Machine Learning in Production / AI Engineering](https://ckaestne.github.io/seai/) | Christian Kästner (CMU) | Ingeniería de software para sistemas con ML: pruebas, despliegue, monitoreo | CC BY-SA 4.0 (repositorio) | R, D |
| [Machine Learning Systems](https://mlsysbook.ai/) | Vijay Janapa Reddi (Harvard) | Sistemas de ML desde el hardware; se construye un mini-framework | CC BY-NC-SA 4.0 | R, P |
| [CS329S: Machine Learning Systems Design](https://stanford-cs329s.github.io/) | Chip Huyen (Stanford) | Notas sobre datos, despliegue y monitoreo (2022) | No declarada | R, D |
| [Deep Learning Tuning Playbook](https://github.com/google-research/tuning_playbook) | Google Research | Cómo mejorar un modelo de forma sistemática | No estándar (ver repositorio) | R, P |

Ampliación y referencia: CMU 10-414/714 Deep Learning Systems (se construye una librería de deep learning; sin licencia); MIT 6.5940 TinyML and Efficient AI Computing (sin licencia); Berkeley CS189/289A y las notas de Jonathan Shewchuk, con exámenes resueltos (sin licencia); MIT 6.036 en OpenCourseWare (CC BY-NC-SA); The Hundred-Page Machine Learning Book de Andriy Burkov (capítulos gratuitos; libro de pago) y Machine Learning Engineering del mismo autor (lectura libre; CC BY-SA 4.0); Probabilistic Machine Learning de Kevin Murphy (CC BY-NC-ND); Deep Learning de Goodfellow, Bengio y Courville (lectura libre; clásico anterior a los transformers); Understanding Machine Learning de Shalev-Shwartz y Ben-David (PDF libre); The Illustrated Transformer de Jay Alammar (CC BY-NC-SA 4.0); Full Stack Deep Learning 2022 (sin licencia; archivado); Microsoft ML for Beginners (MIT).

### 5.3 Inteligencia Artificial

| Recurso | Institución o autor | Qué aporta | Licencia | Uso |
|---|---|---|---|---|
| [Charlas sobre LLMs de Andrej Karpathy](https://karpathy.ai/) | Andrej Karpathy | «Intro to Large Language Models» y «Deep Dive into LLMs» (2025) | Sin licencia declarada | R |
| [CS50's Introduction to AI with Python](https://cs50.harvard.edu/ai/) | Harvard | Búsqueda, incertidumbre, optimización, aprendizaje y lenguaje, con proyectos | CC BY-NC-SA 4.0 | R, P |
| [CS188: Introduction to Artificial Intelligence](https://inst.eecs.berkeley.edu/~cs188/) | UC Berkeley | Búsqueda, juegos, decisiones y aprendizaje por refuerzo; proyectos Pac-Man por semestre | No declarada | R, P |
| [CS224N: Natural Language Processing with Deep Learning](https://web.stanford.edu/class/cs224n/) | Stanford | De word vectors a post-training, agentes y evaluación (invierno 2026) | No declarada | R, D |
| [Speech and Language Processing](https://web.stanford.edu/~jurafsky/slp3/) | Jurafsky y Martin | Libro de referencia de NLP y LLMs (borrador de agosto de 2026) | Sin licencia formal; los autores permiten usarlo en clases | R, D |
| [Hugging Face LLM Course](https://huggingface.co/learn/llm-course) | Hugging Face | Laboratorio del ecosistema: pipelines, ajuste fino, datasets | Apache 2.0 | P, R |
| [LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | Sebastian Raschka | Construir un GPT en PyTorch, capítulo a capítulo | Apache 2.0 (LICENSE.txt; GitHub no lo clasifica como estándar) | P, R |
| [Prompt Engineering Guide](https://www.promptingguide.ai/) | DAIR.AI | Técnicas de prompting y de agentes | MIT | R, P |
| Guías de [OpenAI](https://developers.openai.com/api/docs/guides/prompt-engineering) y [Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview) | OpenAI; Anthropic | Prompt engineering según cada proveedor | No declarada | R, P |
| [OpenAI Cookbook](https://github.com/openai/openai-cookbook) | OpenAI | Recetas de código: RAG, function calling, salidas estructuradas | MIT | P |
| [Hugging Face Agents Course](https://huggingface.co/learn/agents-course/en/unit0/introduction) | Hugging Face | Fundamentos de agentes y sus frameworks | Apache 2.0 | P, R |
| [LLM Agents MOOC](https://llmagents-learning.org/sp25) | UC Berkeley (Dawn Song) | Agentes desde lo introductorio (otoño 2024) hasta la frontera (primavera 2025) | No declarada | R, D |
| [Agents](https://huyenchip.com/2025/01/07/agents.html) | Chip Huyen | Qué es un agente, herramientas, planificación y evaluación | No declarada | R |
| [Generative AI for Beginners](https://github.com/microsoft/generative-ai-for-beginners) y [AI Agents for Beginners](https://github.com/microsoft/ai-agents-for-beginners) | Microsoft | Lecciones con código; el primero tiene traducción al español | MIT | R, P |
| [CS336: Language Modeling from Scratch](https://cs336.stanford.edu/) | Stanford (Hashimoto y Liang) | Construir un LLM completo: tokenizador, arquitectura, entrenamiento, sistemas | Asignaciones MIT; web sin licencia | P, D |
| [Reinforcement Learning: An Introduction](http://incompleteideas.net/book/the-book-2nd.html) | Sutton y Barto | Libro canónico de aprendizaje por refuerzo | © MIT Press (PDF gratuito) | D |
| [Spinning Up in Deep RL](https://spinningup.openai.com/en/latest/) | OpenAI | De la teoría de RL al código | MIT (repositorio) | P, D |
| [Elements of AI](https://www.elementsofai.com/es/) | Universidad de Helsinki y MinnaLearn | Alfabetización en IA sin matemáticas; versión en español | No encontrada; registro gratuito | R |
| [AI Index Report](https://hai.stanford.edu/ai-index) | Stanford HAI | Datos anuales sobre el estado de la IA | © Stanford | R |

Ampliación y referencia: Stanford CS221 (otoño 2026) y CS234 RL (invierno 2026), sin licencia; Berkeley CS285 Deep RL (primavera 2026), sin licencia; curso de RL de David Silver (UCL y DeepMind; CC BY-NC 4.0; clásico). Cursos de Hugging Face: Deep RL (Apache 2.0), a smol course sobre modelos pequeños (Apache 2.0), MCP Course hecho con Anthropic (Apache 2.0), Context Course, Computer Vision (MIT) y Audio (Apache 2.0). Plataformas de proveedores: Anthropic Academy (registro gratuito; repositorio de cursos CC BY-NC 4.0) y OpenAI Academy (registro gratuito). Cursos cortos de DeepLearning.AI (registro gratuito; algunas partes de pago). The Annotated Transformer (Harvard NLP; MIT); Stanford CS25 Transformers United (seminario); CMU 11-711 Advanced NLP y 11-766 Large Language Model Applications (antes 11-667); ETH Zürich Large Language Models; Princeton COS 597G, todos sin licencia. Avanzados: Reasoning from Scratch de Raschka (código Apache 2.0; libro de pago) y nanochat de Karpathy (MIT). LLM Course de Maxime Labonne (Apache 2.0); Harvard CS197 (sin licencia). IA responsable: Ethics of AI (Helsinki) y Stanford CS182. MIT 6.034 en OpenCourseWare (2010; CC BY-NC-SA), solo como antecedente histórico.

### 5.4 Ingeniería de Software

| Recurso | Institución o autor | Qué aporta | Licencia | Uso |
|---|---|---|---|---|
| [MIT 6.102: Software Construction](https://mit.edu/6.102) | MIT | Especificaciones, pruebas, revisión de código y abstracciones de datos, con tareas (primavera 2026) | No declarada | R, P |
| [Software Engineering at Google](https://abseil.io/resources/swe-book) | Winters, Manshreck y Wright | Ingeniería de software a escala: equipos, procesos y herramientas | CC BY-NC-ND 4.0 | R, D |
| [Google Engineering Practices](https://google.github.io/eng-practices/) | Google | Cómo hacer y recibir revisiones de código | CC BY 3.0 | R, P |
| [Refactoring.Guru](https://refactoring.guru/es) | Alexander Shvets | Code smells, refactorizaciones y patrones de diseño; versión en español | Todos los derechos reservados | R, D |
| [Pro Git](https://git-scm.com/book/es/v2) | Chacon y Straub | El libro oficial de Git; traducción completa al español | CC BY-NC-SA 3.0 | R, D |
| [Full Stack Open](https://fullstackopen.com/es/) | Universidad de Helsinki | Desarrollo web moderno con pruebas, CI/CD y contenedores; versión en español | CC BY-NC-SA 3.0 | P, D |
| [CS50W: Web Programming](https://cs50.harvard.edu/web/) | Harvard | Django, SQL, JavaScript, pruebas y CI/CD, con proyectos | CC BY-NC-SA 4.0 | P, R |
| [CMU 15-445: Intro to Database Systems](https://15445.courses.cs.cmu.edu/fall2025/) | Andy Pavlo (CMU) | Bases de datos por dentro, con proyecto en BusTub | No declarada | R, P |
| [System Design Primer](https://github.com/donnemartin/system-design-primer) | Donne Martin | Diseño de sistemas con ejercicios resueltos | CC BY 4.0 | R, D |
| [Operating Systems: Three Easy Pieces](https://pages.cs.wisc.edu/~remzi/OSTEP/) | Remzi y Andrea Arpaci-Dusseau (Wisconsin) | Sistemas operativos explicados con claridad, con simuladores | No declarada (pide citar y enlazar) | R, D |
| [MIT 6.5840: Distributed Systems](https://pdos.csail.mit.edu/6.824/) | MIT | Sistemas distribuidos con laboratorios de Raft en Go | CC BY 3.0 | P, D |
| [OWASP Top 10](https://owasp.org/Top10/2025/) y [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/) | OWASP | Riesgos de seguridad (edición 2025, traducción al español en curso) y guías prácticas, incluidas LLM y agentes | CC BY-SA 4.0 | R, P |
| [Documentación de GitHub Actions](https://docs.github.com/en/actions) y [de Docker](https://docs.docker.com/) | GitHub; Docker | CI/CD y contenedores | CC BY 4.0; Apache 2.0 | R, P |

Ampliación y referencia: MIT 6.1040 Software Construction Studio (otoño 2026), que integra LLMs y agentes en el diseño; sin licencia. Berkeley CS61A y CS61B, práctica con autocalificador (sin licencia). Algoritmos: MIT 6.006 en OpenCourseWare (CC BY-NC-SA) y Berkeley CS170 (sin licencia). Sistemas operativos: MIT 6.1810 con xv6 (CC BY 3.0), Berkeley CS162 y CMU 15-213 (sin licencia). Bases de datos: Berkeley CS186 (sin licencia) y MIT 6.5830 en OpenCourseWare (CC BY-NC-SA). Laboratorios de Stanford: CS144 redes, CS149 computación paralela y GPU, CS110 sistemas, CS155 seguridad (sin licencia) y CS147 interacción persona-ordenador. Práctica científica reproducible: The Turing Way (CC BY 4.0), Research Software Engineering with Python (CC BY 4.0) y Software Design by Example (texto CC BY-NC 4.0, código Hippocratic License 3.0). Diseño: Crafting Interpreters (texto CC BY-NC-ND 4.0, código MIT), Design Patterns for Humans (CC BY 4.0), Microsoft REST API Guidelines (CC BY 4.0), Google API Design Guide (sin licencia), Use The Index, Luke (sin licencia) y High Performance Browser Networking (CC BY-NC-ND 4.0). System Design 101 de ByteByteGo (CC BY-NC-ND 4.0), solo como referencia visual. Libros de pago: Designing Data-Intensive Applications, A Philosophy of Software Design, The Pragmatic Programmer y Clean Code.

### 5.5 Qué queda fuera del catálogo

- **Berkeley CS169A**: solo enlace. Su política prohíbe subir los materiales a sitios públicos o comerciales y usarlos para entrenar modelos de IA públicos.
- **Papers with Code**: cerrado; redirige a Hugging Face Papers.
- **Neural Networks and Deep Learning**, de Michael Nielsen: retirado por el autor en noviembre de 2026.
- **Sitios caídos o sin dirección estable**: r2d3.us; el hub histórico de CS188 (ai.berkeley.edu); CMU 15-440; patterns.dev; y el sitio actual de MIT 6.5830, que no respondió.

## 6. Rutas de aprendizaje

### 6.1 Ruta piloto: ML e IA para programadores

Es la ruta que se desarrolla en detalle. Va de «sé programar» a «construyo y pongo en producción un sistema con ML». Las horas son mi estimación y hay que calibrarlas con el uso real. Cada módulo se apoya en recursos de la sección 5; entre paréntesis va su función (R, P, D).

Se produce en dos oleadas. La primera valida la propuesta de principio a fin sobre los cimientos; la segunda cubre los LLMs y la puesta en producción.

| # | Módulo | Qué logra el estudiante | Horas (est.) | Oleada |
|---|---|---|---|---|
| 1 | Entorno y herramienta | Trabaja con la línea de comandos, Git y notebooks sin fricción | 8–12 | 1 |
| 2 | Intuiciones | Explica qué es aprender de datos y qué hace una red neuronal | 10–15 | 1 |
| 3 | Matemáticas justas y necesarias | Lee las fórmulas de un curso de ML sin quedarse atascado | 25–40 | 1 |
| 4 | ML clásico | Entrena y evalúa un modelo con scikit-learn de principio a fin | 30–45 | 1 |
| 5 | Deep learning desde el código | Construye y entrena una red neuronal propia en PyTorch | 35–50 | 1 |
| 6 | Modelos de lenguaje por dentro | Construye un GPT pequeño y lo ajusta a una tarea | 30–45 | 2 |
| 7 | Aplicaciones con LLMs | Construye una aplicación con RAG y herramientas, y la evalúa | 20–30 | 2 |
| 8 | Agentes | Construye un agente con límites claros y bitácora | 20–30 | 2 |
| 9 | Del modelo al producto | Lleva un proyecto de ML a un repositorio con pruebas, CI y despliegue | 30–45 | 2 |
| 10 | Evaluación, seguridad e IA responsable | Evalúa un sistema con LLMs y reconoce sus riesgos | 12–18 | 2 |

En total, entre 220 y 330 horas.

**1. Entorno y herramienta**
- Temas: shell y entornos; Git y GitHub; entornos de Python y notebooks; depurar y perfilar; empaquetar y publicar código; programar con agentes de IA con criterio.
- Núcleo: The Missing Semester (R, P); Scientific Python Lectures (P); Python Data Science Handbook, capítulos de NumPy y pandas (P).
- Práctica: montar el entorno y un notebook reproducible con un análisis pequeño, versionado en Git.

**2. Intuiciones: qué es el machine learning**
- Temas: qué aprende un modelo (datos, pérdida, optimización); regresión y clasificación; sobreajuste y validación; neuronas, capas y activaciones; descenso de gradiente; qué es un LLM a grandes rasgos.
- Núcleo: Karpathy, «Intro to LLMs» (R); serie de redes neuronales de 3Blue1Brown (R); MLU-Explain (R, P); A Neural Network Playground (P); Google MLCC, módulos de regresión y clasificación (R, P).
- Práctica: entrenar una red en Playground y explicar qué pasa al cambiar la tasa de aprendizaje, las capas y la regularización.

**3. Matemáticas justas y necesarias**
- Temas: vectores, matrices y transformaciones; derivadas y gradiente; probabilidad y variables aleatorias; distribuciones; estimación, sesgo y varianza; máxima verosimilitud.
- Núcleo: Essence of Linear Algebra y Essence of Calculus (R); Mathematics for Machine Learning (R, D, P); Interactive Linear Algebra (R, P); Introduction to Probability del MIT (R, P, D); Seeing Theory (R, P); matemáticas de Dive into Deep Learning (R, P).
- Práctica: implementar regresión lineal y PCA solo con NumPy, con los notebooks de Mathematics for Machine Learning.

**4. ML clásico**
- Temas: regresión lineal y logística; regularización ridge y lasso; árboles y ensembles; SVM y kernels; validación cruzada y métricas; sesgo y varianza; clustering y PCA; el pipeline de un proyecto con scikit-learn.
- Núcleo: An Introduction to Statistical Learning (R, P, D); CS229 Course Notes y clases de Andrew Ng (R, D); Google MLCC (R, P); MLU-Explain (R); ML Zoomcamp, primeros módulos (P).
- Práctica: un proyecto completo con scikit-learn sobre un dataset real, con validación y reporte de métricas.

**5. Deep learning desde el código**
- Temas: autograd y backpropagation; tensores y entrenamiento en PyTorch; redes fully connected; convoluciones y visión; de RNN a atención; el Transformer por dentro; optimizadores, inicialización y regularización; cómo entrenar bien.
- Núcleo: Neural Networks: Zero to Hero (P, D); fast.ai y fastbook (P, R); Dive into Deep Learning (R, P, D); MIT 6.S191 (R, P); CS231n notes (R, P); PyTorch Blitz y Learn PyTorch (P); The Illustrated Transformer (R); The Little Book of Deep Learning (R, D); Tuning Playbook (R, P).
- Práctica: construir micrograd y un modelo de lenguaje a nivel de carácter, y entrenar un clasificador de imágenes en PyTorch.

**6. Modelos de lenguaje por dentro**
- Temas: tokenización; embeddings; preentrenamiento; decodificación; ajuste fino con instrucciones; post-training con refuerzo (RLHF, DPO); modelos de razonamiento; evaluación de LLMs.
- Núcleo: LLMs-from-scratch (P, R); Hugging Face LLM Course (P, R); Karpathy, «Let's build GPT» y «Deep Dive into LLMs» (R, P); CS224N (R, D); Speech and Language Processing (R, D); CS336 (P, D).
- Práctica: construir un GPT pequeño y ajustarlo a una tarea con Hugging Face.

**7. Aplicaciones con LLMs: prompting, RAG y herramientas**
- Temas: anatomía de un prompt; técnicas (few-shot, cadena de pensamiento, descomposición); salidas estructuradas; RAG; function calling; evaluación de la aplicación; costo, latencia y modelos pequeños.
- Núcleo: Prompt Engineering Guide (R, P); guías de OpenAI y Anthropic (R, P); OpenAI Cookbook (P); Generative AI for Beginners (R, P); Anthropic Academy (R).
- Práctica: un asistente con RAG sobre documentos propios, con una evaluación simple.

**8. Agentes**
- Temas: herramientas, planificación y memoria; el ciclo pensamiento-acción-observación; patrones (ReAct, reflexión, multi-agente); MCP y function calling; observabilidad y evaluación; seguridad del agente; context engineering.
- Núcleo: Agents, de Chip Huyen (R); Hugging Face Agents Course (P, R); LLM Agents MOOC (R, D); AI Agents for Beginners (R, P); Hugging Face MCP Course (P); OWASP Cheat Sheets de LLM (R).
- Práctica: un agente con herramientas que resuelva una tarea acotada, con límites y bitácora.

**9. Del modelo al producto**
- Temas: del notebook al producto; pruebas de código, datos y modelos; experimentación y trazabilidad; pipelines; despliegue (lote, API, streaming); contenedores y CI/CD; monitoreo y deriva; diseño de sistemas de ML; seguridad de la cadena de suministro.
- Núcleo: Made With ML (R, P); MLOps Zoomcamp (P, R); Machine Learning in Production de Kästner (R, D); CS329S (R, D); Machine Learning Systems (R, P); MIT 6.102, lecturas de pruebas y revisión de código (R); Google Engineering Practices (R); OWASP Top 10 (R); documentación de GitHub Actions y Docker (R, P).
- Práctica: llevar el proyecto del módulo 4 o del 6 a un repositorio con pruebas, CI y una API desplegada.

**10. Evaluación, seguridad e IA responsable**
- Temas: por qué cuesta evaluar LLMs; evaluar el propio caso con rúbricas; inyección de prompt y fuga de datos; sesgos; privacidad y derechos de autor; impacto laboral y regulación.
- Núcleo: AI Index Report (R); Ethics of AI (R); Stanford CS182 (R); OWASP Cheat Sheets (R); Anthropic Academy, capacidades y limitaciones (R).
- Práctica: diseñar la evaluación de un caso propio y auditar sus riesgos.

**Opcional: aprendizaje por refuerzo y post-training**
- Temas: MDPs y recompensa; programación dinámica y Monte Carlo; TD y Q-learning; policy gradient; RLHF y RLVR; inferencia escalada y razonamiento.
- Núcleo: Sutton y Barto, capítulos 1 a 6 y 13 (D); Spinning Up (P, D); David Silver (D); Stanford CS234 (R, D); Berkeley CS285, clases de RLHF (D); Hugging Face Deep RL Course (P); Reasoning from Scratch (P, D).

### 6.2 Rutas siguientes

Solo estructura. Los recursos están en la sección 5.

**B. Ingeniería de Software para programadores.** Para quien quiere subir de nivel en el oficio, con o sin ML.
1. Herramientas y oficio: The Missing Semester, Pro Git.
2. Diseño y calidad de código: MIT 6.102, Refactoring.Guru, A Philosophy of Software Design (libro de pago).
3. Pruebas y revisión de código: MIT 6.102, Google Engineering Practices, Software Engineering at Google.
4. Desarrollo web completo: Full Stack Open o CS50W.
5. Datos, del SQL a las bases de datos por dentro: CMU 15-445, Berkeley CS186, Use The Index, Luke.
6. Arquitectura y diseño de sistemas: System Design Primer, guías de API de Microsoft y Google.
7. Sistemas operativos y redes: OSTEP, MIT 6.1810, Stanford CS144.
8. Sistemas distribuidos: MIT 6.5840, Berkeley CS162.
9. Seguridad para desarrolladores: OWASP Top 10 y Cheat Sheets, Stanford CS155.
10. Programación paralela y GPU: Stanford CS149.
11. Diseñar software con IA: MIT 6.1040.

**C. IA clásica y aprendizaje por refuerzo.** Para quien quiere las bases clásicas antes de los LLMs.
1. Búsqueda y juegos: Berkeley CS188, Stanford CS221.
2. Conocimiento e incertidumbre: CS50 AI, MIT 6.034 (histórico).
3. Aprendizaje por refuerzo: Sutton y Barto, David Silver, Stanford CS234.
4. RL profundo: Berkeley CS285, Spinning Up, Hugging Face Deep RL Course.

**D. LLMs avanzados: construir y entrenar modelos.** Continuación de la ruta piloto para quien quiere llegar al fondo.
1. Construir un LLM completo: Stanford CS336, nanochat.
2. Sistemas de deep learning: CMU 10-414/714, Machine Learning Systems.
3. NLP avanzado: CMU 11-711, Speech and Language Processing.
4. Razonamiento y post-training: Reasoning from Scratch, LLM Agents MOOC (edición avanzada).
5. Frontera: Stanford CS25, ETH Zürich Large Language Models, Princeton COS 597G.
6. Eficiencia e inferencia: MIT 6.5940, Stanford CS149.

## 7. Vacíos que ML-ING llena con contenido propio

La investigación encontró pocos recursos abiertos y verificables en estos temas. Son los que mejor distinguen a ML-ING y deberían escribirse primero:

1. **Resúmenes de calidad en español.** Casi todo lo verificado está en inglés. Solo siete recursos tienen versión en español: Seeing Theory, Elements of AI, Refactoring.Guru, Pro Git, Full Stack Open, Generative AI for Beginners de Microsoft y OWASP Top 10:2025 (traducción en curso).
2. **Evaluación de LLMs** como tema propio; hoy está repartido entre CS336, CS224N y cursos de Hugging Face.
3. **Seguridad práctica de agentes**, con laboratorios de inyección de prompt y defensas.
4. **Post-training en la práctica** (RLHF, DPO) reunido en un solo lugar.
5. **El puente entre la IA clásica y los agentes con LLM.**
6. **Pruebas de software modernas** y **revisión de código asistida por IA.**
7. **Arquitectura de aplicaciones con LLM** (RAG, serving) a nivel de infraestructura.
8. **Seguridad de la cadena de suministro de ML**: paquetes, modelos y datos de terceros.
9. **Práctica de probabilidad y estadística con autocalificación**, que no se encontró abierta.

## 8. Riesgos y mantenimiento

| Riesgo | Evidencia | Mitigación |
|---|---|---|
| **Los enlaces se mueven** | El primer día aparecieron más de veinte cambios: cursos renumerados en MIT (6.036 → 6.390, 6.1020 → 6.102, 6.824 → 6.5840), CMU (11-667 → 11-766) y Berkeley (CS182 → EECS 182, CS169 → CS169A); Papers with Code cerrado; el hub de CS188 caído | Enlazar al sitio raíz y no a la página de un semestre; guardar `últimaVerificación` por recurso; revisar cada trimestre |
| **El contenido se fecha** | Los cursos cambian cada semestre y la documentación de proveedores, cada semana | Los resúmenes hablan de conceptos duraderos; lo volátil (nombres de modelos, precios) lleva fecha de revisión |
| **Dependencia de terceros** | Gran parte del material está en YouTube, Coursera o edX | Cada tema funciona con el resumen y la práctica propios; las fuentes son opcionales |
| **Licencias** | Gran parte de los cursos no declara licencia; otros son no comerciales o sin derivadas | Reglas de la sección 4; decidir temprano si habrá uso comercial |
| **Políticas de uso de IA de las fuentes** | CS169A prohíbe usar sus materiales para entrenar modelos de IA públicos | Comprobar la política antes de usar una fuente para resúmenes |
| **Errores en resúmenes generados con LLM** | Es el método de producción del proyecto | Revisión humana obligatoria y fuentes citadas en cada tema |
| **Verificaciones incompletas** | Sitios que se renderizan con JavaScript (Kaggle Learn, Understanding Deep Learning, Building AI) y catálogos que bloquean el acceso automatizado (O'Reilly) | Completar la verificación con un navegador; la app marca el estado de cada recurso |

## 9. Decisiones

Tomadas el 2026-12-04. El usuario delegó las decisiones que estaban abiertas y fijó una condición: **ML-ING no tendrá uso comercial**.

1. **Supuestos de la sección 1:** se confirman. El público ya sabe programar; la interfaz y los resúmenes van en español y las fuentes se enlazan en su idioma original. Cambia el alcance (supuesto C): se producen las cuatro rutas, no solo el piloto.
2. **Uso comercial: no hay.** Se pueden adaptar materiales con licencia no comercial (la mayoría de los cursos abiertos del MIT y de Harvard), siempre con atribución. Aun así, los resúmenes son síntesis propia y la app solo enlaza.
3. **IA clásica y aprendizaje por refuerzo:** tienen ruta propia (C). En la ruta piloto, el refuerzo aparece solo como post-training (módulo 6); el módulo opcional de RL se disuelve en la ruta C.
4. **Cómo se practica:** ejercicios y proyectos autoevaluables con criterios de logro, sin corrección humana. No hay ejecución de código dentro de la app ni un banco de ejercicios propio, por ahora.
5. **Progreso:** local, en el navegador, sin cuentas ni sincronización. Exportar e importar el progreso queda como mejora posible.
6. **Enlaces en español:** cuando el recurso tiene versión oficial en español, se enlaza esa; el resto, en su idioma original.
7. **Formato del contenido:** `resumen` y `practica.enunciado` llevan Markdown con un subconjunto limitado (texto, listas, código) y la app los renderiza con `react-markdown`. Las reglas están en `docs/guia-contenido.md`.
8. **Producción del contenido:** por módulos en `content/_partes/`, validados con `scripts/validar-parte.ts` y fusionados con `scripts/fusionar-partes.ts`.
9. **Tema `neutral` y nombre ML-ING:** se mantienen.
10. **Revisión humana:** todo contenido producido con LLM es un borrador hasta que una persona lo revisa (riesgo de la sección 8).

## 10. Siguientes pasos

1. Cargar en la app el núcleo de la sección 5, con su fecha de verificación, en lugar de la ruta de ejemplo provisional.
2. Cerrar las decisiones de la sección 9.
3. Escribir la primera oleada (módulos 1 a 5): 34 temas, cada uno con resumen, práctica y profundizar. Un tema está terminado cuando pasó revisión humana y cita sus fuentes.
4. Completar las verificaciones pendientes: Kaggle Learn, Understanding Deep Learning, Building AI, el sitio actual de MIT 6.5830 y la segunda edición de Designing Data-Intensive Applications.
5. Hacer la primera revisión trimestral de enlaces en marzo de 2027.

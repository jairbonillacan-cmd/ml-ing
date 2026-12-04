# Recursos verificados — Machine Learning
_Fecha: 2026-12-04. Investigación para el plan de recursos de ML-ING._

## Resumen

**Conteo**: 40 recursos verificados / 2 verificados parcialmente (Kaggle Learn y 3Blue1Brown: URL activa pero contenido renderizado por JS) / 2 descartados (Michael Nielsen retiró su libro; r2d3.us caído) / 1 retirado y redirigido (Papers with Code).

- **Papers with Code está cerrado**: `paperswithcode.com` redirige (302) a `https://huggingface.co/papers/trending`. Cualquier enlace a PwC en la plataforma debe sustituirse o eliminarse.
- **Michael Nielsen retiró su libro**: `neuralnetworksanddeeplearning.com` muestra desde noviembre de 2026 una nota del autor explicando que bajó el libro. Ya no es utilizable como recurso de la ruta.
- **Tres cursos clave cambiaron de nombre o número**: MIT 6.036 → **6.390 "Introduction to Machine Learning"** (introml.mit.edu); Berkeley CS182/282 → **EECS 182/282A "Deep Neural Networks"**; MIT 6.5940 → **"TinyML and Efficient AI Computing"** (antes "...Deep Learning Computing"). Full Stack Deep Learning se reorientó como **"The Full Stack"** (bootcamps de LLM).
- **Ola nueva 2023–2026 de language models y agentes desde la universidad**: Stanford **CS336 "Language Modeling from Scratch"** (lecturas y assignments públicas), Berkeley **LLM Agents MOOC** (Dawn Song, grabaciones públicas), CMU **10-414/714 Deep Learning Systems** (construyes una librería completa), y **Hugging Face Learn** con 12 cursos gratuitos.
- **Los libros abiertos son la columna vertebral con licencias claras**: d2l.ai (texto CC BY-SA 4.0, notebooks ejecutables en PyTorch/JAX/TensorFlow, 2.ª edición activa), Murphy (CC BY-NC-ND), Prince (CC BY-NC-ND), Fleuret "The Little Book of Deep Learning" (v1.3, 2026).
- **Los cursos universitarios publican notas/slides pero pocas grabaciones del año en curso**: CS229 exige login de Stanford para sus documentos (aunque las "Course Notes" oficiales PDF siguen públicas), EECS 182 no graba en Fall 2026, CMU 10-701 solo tiene vídeos en Canvas interno.
- **En MLOps lo gratuito y activo está fuera de las universidades**: ML Zoomcamp y MLOps Zoomcamp (repos actualizados a diciembre de 2026), Made With ML (MIT) y Microsoft ML for Beginners (MIT); Full Stack Deep Learning archivado en su edición 2022/2023.
- **Burkov usa el modelo "read first, buy later"**: capítulos descargables gratis de "The Hundred-Page Machine Learning Book" y lectura libre de "Machine Learning Engineering" (wiki con CC BY-SA 4.0).

## Criterios

- **Prestigio verificable**: impartido por universidades o autores reconocidos, comprobado en la página oficial (no en terceros).
- **Acceso abierto**: materiales consultables sin pagar; se distingue entre gratuito sin registro, con registro y de pago.
- **Vigencia**: edición u oferta reciente (idealmente 2022–2026); se documenta la última edición verificada.
- **Enfoque práctico**: código, ejercicios, laboratorios o proyectos reales, no solo teoría.
- **Apto para programadores**: el recurso parte de saber programar y enseña ML desde el código.
- **Licencia o términos identificados**: cita a la página o archivo LICENSE donde aparece; si no, «no encontrada».

## Recursos verificados

Ordenados de más a menos valiosos para una ruta dirigida a programadores que entran a ML e IA.

### Neural Networks: Zero to Hero
- **Institución o autor**: Andrej Karpathy (ex director de IA de Tesla, cofundador de OpenAI).
- **URL**: https://karpathy.ai/zero-to-hero.html — verificada 2026-12-04. Código: https://github.com/karpathy/nn-zero-to-hero — verificada 2026-12-04.
- **Tipo**: curso con video (YouTube) + código desde cero.
- **Cubre**: backpropagation (micrograd), language modeling (makemore), activaciones/gradients/BatchNorm, WaveNet, GPT desde cero, tokenizador GPT.
- **Prerrequisitos**: "solid programming (Python), intro-level math (e.g. derivative, gaussian)" (texto de la página).
- **Acceso**: gratuito sin registro (YouTube).
- **Licencia o términos**: MIT para el código (https://github.com/karpathy/nn-zero-to-hero/blob/master/LICENSE). Los vídeos: sin licencia explícita (no encontrada).
- **Última edición o actualización**: serie abierta ("ongoing..." en la página); incluye el vídeo del tokenizador (2024). Vídeos de LLMs de 2025: no confirmado en la página en la fecha de consulta.
- **Por qué cuenta**: el autor es una referencia del campo (cluster fundador de OpenAI, ex Tesla); es el recurso "desde cero en código" más citado para programadores.
- **Uso propuesto**: práctica (construir todo desde cero) + profundizar. Ideal como espina dorsal de la ruta inicial de un programador.
- **Puntos de entrada**: vídeo 1 (micrograd/backprop), luego "Let's build GPT" (el más popular).

### Practical Deep Learning for Coders (fast.ai) y su libro
- **Institución o autor**: Jeremy Howard y Rachel Thomas, fast.ai.
- **URL**: https://course.fast.ai — verificada 2026-12-04. `book.fast.ai` responde 200 pero redirige a course.fast.ai (verificado con curl). Libro/notebooks: https://github.com/fastai/fastbook — verificada 2026-12-04.
- **Tipo**: curso con video + libro abierto (notebooks).
- **Cubre**: visión, NLP, tabular, collaborative filtering, despliegue, random forests y un modelo desde cero; parte 2 "Deep Learning Foundations to Stable Diffusion" (30+ h).
- **Prerrequisitos**: "you know how to code (a year of experience is enough), preferably in Python" y matemáticas de bachillerato (texto de la página).
- **Acceso**: gratuito sin registro (vídeos en YouTube, libro "freely available" en línea).
- **Licencia o términos**: código y notebooks del libro bajo GNU GPL v3 ("All code, including code in notebooks, but not including prose" — https://github.com/fastai/fastbook/blob/master/LICENSE). El curso: sin licencia explícita en la página (no encontrada).
- **Última edición o actualización**: edición 2022 (grabada en University of Queensland), vigente como versión actual del sitio.
- **Por qué cuenta**: el curso "top-down" más famoso para programadores; su enfoque (entrenar algo útil el primer día) encaja exactamente con el público piloto de ML-ING.
- **Uso propuesto**: práctica + fuente para resúmenes. Buen sustituto "práctico" de un primer curso formal.
- **Puntos de entrada**: lecciones 1–4 (visión y tabular con fastai), capítulos 1–5 de fastbook.

### Machine Learning Specialization (DeepLearning.AI + Stanford Online)
- **Institución o autor**: Andrew Ng, Eddy Shyu, Aarti Bagul, Geoff Ladwig (DeepLearning.AI y Stanford Online).
- **URL**: https://www.deeplearning.ai/courses/machine-learning-specialization/ — verificada 2026-12-04.
- **Tipo**: curso con video (3 cursos en Coursera, con labs en Python).
- **Cubre**: regresión y clasificación supervisada, algoritmos avanzados (redes neuronales, árboles), clustering, recommenders, introducción a RL.
- **Prerrequisitos**: "understand basic coding (for loops, functions, if/else statements)" y "high school-level math" (texto de la página).
- **Acceso**: gratuito con registro (auditoría en Coursera); certificado de pago ("If you're auditing the course for free, a certificate will not be provided").
- **Licencia o términos**: sin licencia de contenido; términos de uso de DeepLearning.AI en el pie del sitio.
- **Última edición o actualización**: versión actual de la especialización (relanzada en 2022 sobre el curso histórico de Ng); página activa en 2026.
- **Por qué cuenta**: el curso de introducción a ML más tomado de la historia, actualizado con Python; es el estándar de facto de "primer curso de ML".
- **Uso propuesto**: fuente para resúmenes + práctica guiada (labs).
- **Puntos de entrada**: curso 1 (Supervised Machine Learning: Regression and Classification).

### Machine Learning Crash Course (Google)
- **Institución o autor**: Google (developers.google.com).
- **URL**: https://developers.google.com/machine-learning/crash-course — verificada 2026-12-04.
- **Tipo**: interactivo / guía (lecciones con ejercicios y visuales, "fast-paced, practical introduction to machine learning").
- **Cubre**: regresión lineal y logística, clasificación, datos numéricos y categóricos, overfitting, redes neuronales, embeddings, "Intro to Large Language Models" (marcado "New"), Production ML Systems, AutoML ("New"), ML Fairness.
- **Prerrequisitos**: página con enlace "View prerequisites" (no listados en el HTML consultado).
- **Acceso**: gratuito sin registro (el contenido no pide inicio de sesión).
- **Licencia o términos**: no encontrados en la página del curso.
- **Última edición o actualización**: versión renovada vigente (el original corre "since 2018"); módulos nuevos de LLM y AutoML añadidos.
- **Por qué cuenta**: gratuito, corto y mantenido por Google; ideal como "onboarding" antes de un curso largo.
- **Uso propuesto**: fuente para resúmenes (los módulos son resumenes ya hechos) + práctica ligera.
- **Puntos de entrada**: módulos "Linear Regression", "Classification" y el nuevo "Intro to Large Language Models".

### Dive into Deep Learning (d2l.ai)
- **Institución o autor**: 1.ª ed.: Aston Zhang, Zachary C. Lipton, Mu Li, Alexander J. Smola (Cambridge University Press, 2023). 2.ª ed. en curso (versión del sitio 2026.12.02).
- **URL**: https://d2l.ai — verificada 2026-12-04.
- **Tipo**: libro abierto + notebooks interactivos ejecutables (Colab/Kaggle).
- **Cubre**: de tensores y autodiff a CNNs, RNNs, attention/Transformers, optimización y computación de rendimiento; notebooks en PyTorch (221), JAX (188), TensorFlow (115) y MXNet.
- **Prerrequisitos**: el capítulo 1 incluye álgebra lineal, cálculo y probabilidad; "Begin here if you are new to deep learning".
- **Acceso**: gratuito sin registro ("Read freely online, download the PDFs, or run the notebooks directly").
- **Licencia o términos**: texto CC BY-SA 4.0; código bajo licencia MIT modificada ("The text is licensed under CC BY-SA 4.0", "the sample and reference code under a modified MIT license" — d2l.ai).
- **Última edición o actualización**: 2.ª edición activa (versión 2026.12.02 del sitio).
- **Por qué cuenta**: libro-texto adoptado en ~500 universidades y libro de referencia de DL con código ejecutable; la licencia CC BY-SA permite adaptar el contenido (con atribución y compartiendo igual) para resúmenes.
- **Uso propuesto**: fuente para resúmenes + práctica (notebooks) + profundizar.
- **Puntos de entrada**: parte "Basics" (linear networks, MLP) y capítulos de attention/Transformers.

### Stanford CS231n: Deep Learning for Computer Vision (+ notas)
- **Institución o autor**: Stanford University (Fei-Fei Li, Ehsan Adeli, Justin Johnson, Zane Durante, Tiange Xiang).
- **URL**: https://cs231n.stanford.edu — verificada 2026-12-04 (Spring 2026). Notas públicas: https://cs231n.github.io — verificada 2026-12-04.
- **Tipo**: notas de clase + curso con video (histórico).
- **Cubre**: clasificación de imágenes, kNN/softmax, backprop, redes neuronales, CNNs, visualización, transfer learning; assignments 2026 incluyen transformers, self-supervised learning y diffusion models.
- **Prerrequisitos**: "Proficiency in Python", cálculo y álgebra lineal universitarios, probabilidad básica (CS109) (texto de la página).
- **Acceso**: gratuito sin registro para las notas y assignments; vídeos del año en curso solo en Canvas (Stanford); grabaciones de años anteriores públicas en YouTube.
- **Licencia o términos**: MIT para el sitio de notas, copyright 2015 Andrej Karpathy (https://github.com/cs231n/cs231n.github.io/blob/master/LICENSE).
- **Última edición o actualización**: Spring 2026 (assignments actualizados).
- **Por qué cuenta**: el curso de DL aplicado más influyente (formó a una generación de practicantes); sus notas son resúmenes técnicamente perfectos.
- **Uso propuesto**: fuente para resúmenes (módulos 1–2 de las notas) + práctica (assignments).
- **Puntos de entrada**: módulo 1 de cs231n.github.io (image classification → backprop → redes neuronales).

### Stanford CS229: Machine Learning (+ Course Notes)
- **Institución o autor**: Stanford University (docencia actual: Jehangir Amjad y Anand Avati; creador del curso online: Andrew Ng).
- **URL**: https://cs229.stanford.edu — verificada 2026-12-04 (Summer 2026). Notas oficiales públicas: https://cs229.stanford.edu/main_notes.pdf — verificada 2026-12-04 (HTTP 200, PDF de 5,3 MB, modificado 2026-08). Playlist oficial: https://www.youtube.com/playlist?list=PLoROMvodv4rMiGQp3WXShtMGgzqpfVfbU — verificada 2026-12-04 ("Stanford CS229: Machine Learning led by Andrew Ng | Autumn 2018").
- **Tipo**: notas de clase + curso con video (histórico).
- **Cubre**: aprendizaje supervisado (regresión lineal/logística, SVMs, kernels), generativo, aprendizaje no supervisado (PCA, clustering, EM), teoría (bias-variance, VC).
- **Prerrequisitos**: programación Python/NumPy no trivial, probabilidad (CS109), cálculo multivariable y álgebra lineal (texto de la página).
- **Acceso**: gratuito sin registro para las notas y la playlist de 2018; los documentos del sitio actual requieren "logged into your Stanford email".
- **Licencia o términos**: no encontrada (ni en el sitio ni en el PDF de notas).
- **Última edición o actualización**: notas actualizadas (PDF modificado en agosto de 2026); curso ofertado cada trimestre.
- **Por qué cuenta**: el curso de ML clásico por excelencia; las "Course Notes" compiladas son la referencia en inglés más citada para la teoría fundamental.
- **Uso propuesto**: fuente para resúmenes (teoría) + profundizar.
- **Puntos de entrada**: notas 1–4 del main_notes.pdf (supervised learning, GLMs, kernels) y las primeras 10 clases de la playlist de 2018.

### MIT 6.S191: Introduction to Deep Learning
- **Institución o autor**: MIT (Alexander Amini y Ava Amini; sponsor de facultad: Daniela Rus).
- **URL**: https://introtodeeplearning.com — verificada 2026-12-04.
- **Tipo**: curso con video + laboratorios (bootcamp intensivo anual).
- **Cubre**: redes neuronales y backprop, secuencia (RNN/transformers), deep vision, generative (diffusion/GANs), LLMs y fine-tuning, RL; labs de música, detección facial y fine-tuning de un LLM.
- **Prerrequisitos**: "very elementary knowledge of linear algebra and calculus" (texto de la página).
- **Acceso**: gratuito sin registro (slides PDF, vídeos en YouTube y labs en GitHub públicos); registro solo para seguimiento o crédito MIT.
- **Licencia o términos**: los materiales están "open-sourced to the world for free" bajo licencia MIT, con obligación de acreditar "© Alexander Amini and Ava Amini, MIT Introduction to Deep Learning, IntroToDeepLearning.com" (indicado en la propia página).
- **Última edición o actualización**: edición 2026 (marzo–mayo de 2026, for-credit de 3 unidades).
- **Por qué cuenta**: actualizado cada año con lo último (diffusion, LLMs); licencia MIT explícita, ideal para derivar contenido con atribución.
- **Uso propuesto**: fuente para resúmenes + práctica (labs).
- **Puntos de entrada**: lecturas 1–3 de 2026 y el lab "Fine-Tune an LLM".

### MLU-Explain (Amazon Machine Learning University)
- **Institución o autor**: Amazon (Machine Learning University).
- **URL**: https://mlu-explain.github.io — verificada 2026-12-04. Repo: https://github.com/aws-samples/aws-mlu-explain — verificada 2026-12-04.
- **Tipo**: interactivo (visual essays).
- **Cubre**: neural networks, linear/logistic regression, decision trees, random forest, ROC/AUC, cross-validation, train/test/validation, precision & recall, bias-variance, double descent.
- **Prerrequisitos**: ninguno declarado; nivel introductorio.
- **Acceso**: gratuito sin registro.
- **Licencia o términos**: CC BY-SA 4.0 en el LICENSE del repo (https://github.com/aws-samples/aws-mlu-explain/blob/main/LICENSE).
- **Última edición o actualización**: repo activo (commits hasta 2026); incluye ensayos recientes sobre double descent.
- **Por qué cuenta**: la mejor colección de visualizaciones interactivas de conceptos base; licencia CC BY-SA compatible con resúmenes adaptados.
- **Uso propuesto**: fuente para resúmenes (incrustar/enlazar) + material visual de apoyo.
- **Puntos de entrada**: "A Visual Introduction to Neural Networks" y "Train, Test, And Validation Sets".

### A Neural Network Playground (TensorFlow Playground)
- **Institución o autor**: Daniel Smilkov y Shan Carter, con el equipo Big Picture/Google Brain; alojado por TensorFlow.
- **URL**: https://playground.tensorflow.org — verificada 2026-12-04. Repo: https://github.com/tensorflow/playground — verificada 2026-12-04.
- **Tipo**: interactivo (laboratorio en el navegador).
- **Cubre**: entrenamiento de una red neuronal pequeña en vivo: learning rate, activaciones, regularización L1/L2, datasets 2D, train/test loss por época.
- **Prerrequisitos**: ninguno; excelente para intuición antes de la teoría.
- **Acceso**: gratuito sin registro.
- **Licencia o términos**: Apache 2.0 ("You're free to use it in any way that follows our Apache License" — playground.tensorflow.org; LICENSE en el repo).
- **Última edición o actualización**: estable desde 2016, sigue operativo; sin cambios recientes declarados.
- **Por qué cuenta**: referencia clásica para "ver" una red aprender; licencia Apache permite incrustarlo.
- **Uso propuesto**: interactivo de apoyo a resúmenes (práctica de intuición).
- **Puntos de entrada**: dataset "spiral" con ReLU y dos capas ocultas.

### The Illustrated Transformer (Jay Alammar)
- **Institución o autor**: Jay Alammar (autor independiente).
- **URL**: https://jalammar.github.io/illustrated-transformer/ — verificada 2026-12-04.
- **Tipo**: guía o documentación (visual essay).
- **Cubre**: arquitectura Transformer de "Attention is All You Need": encoders/decoders, self-attention, multi-head attention, positional encoding, residual connections.
- **Prerrequisitos**: redes neuronales básicas.
- **Acceso**: gratuito sin registro.
- **Licencia o términos**: CC BY-NC-SA 4.0 ("This work is licensed under a Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License" — pie del artículo).
- **Última edición o actualización**: publicado en junio de 2018; sigue siendo la explicación visual de referencia (sin revisión posterior declarada).
- **Por qué cuenta**: el artículo visual más citado del Transformer; base de innumerables cursos.
- **Uso propuesto**: fuente para resúmenes (enlazar; el NC impide obras derivadas comerciales).
- **Puntos de entrada**: el artículo completo; complementar con "The Illustrated GPT-2" del mismo autor.

### Kaggle Learn
- **Institución o autor**: Kaggle (Google).
- **URL**: https://www.kaggle.com/learn — verificada parcialmente 2026-12-04 (URL activa, título "Learn Python, Data Viz, Pandas & More | Tutorials | Kaggle"; el detalle de cursos no pudo confirmarse porque la página se renderiza por JS).
- **Tipo**: interactivo (micro-cursos con notebooks).
- **Cubre**: (no confirmado en fuente primaria en esta consulta) micro-cursos conocidos de Python, pandas, Intro to Machine Learning, Intermediate Machine Learning, Intro to Deep Learning.
- **Prerrequisitos**: ninguno declarado en la página verificada.
- **Acceso**: gratuito con registro (cuenta Kaggle); no confirmado en la página por el renderizado JS.
- **Licencia o términos**: no encontrados en la página verificada.
- **Última edición o actualización**: no confirmada.
- **Por qué cuenta**: práctica inmediata en notebooks con datos reales y sin configuración; complemento natural de Google MLCC.
- **Uso propuesto**: práctica (notebooks guiados).
- **Puntos de entrada**: "Intro to Machine Learning" (identificación no re-verificada; ver nota de verificación parcial).

### MIT 6.390 Introduction to Machine Learning / MIT 6.036 en OpenCourseWare
- **Institución o autor**: MIT EECS (la versión OCW de 6.036: Kaelbling, Lozano-Pérez, Chuang, Boning).
- **URL**: https://introml.mit.edu (6.390, Fall 2026) — verificada 2026-12-04. OCW 6.036 Fall 2020: https://ocw.mit.edu/courses/6-036-introduction-to-machine-learning-fall-2020/ — verificada 2026-12-04.
- **Tipo**: notas de clase + curso (OCW con ejercicios online).
- **Cubre**: perceptrón, regresión logística, redes neuronales, ML no supervisado, RL; parte del Open Learning Library "free to use", "view and use all the materials without enrolling".
- **Prerrequisitos**: matemáticas básicas de MIT (álgebra lineal, cálculo, probabilidad); no listados en la página de 6.390 consultada.
- **Acceso**: OCW gratuito sin registro (registro opcional para progreso); introml.mit.edu requiere login MIT para el acceso completo.
- **Licencia o términos**: 6.390: "Licensed under CC BY-NC-SA 4.0" (pie de introml.mit.edu). OCW: pie con enlace a Creative Commons en la página del curso.
- **Última edición o actualización**: OCW: Fall 2020; 6.390: Fall 2026 (curso activo, antes numerado 6.036).
- **Por qué cuenta**: la versión "difícil pero razonable" del primer curso de ML del MIT; 6.036 en OCW es de lo mejor con ejercicios autocontenidos y gratuitos.
- **Uso propuesto**: fuente para resúmenes + profundizar.
- **Puntos de entrada**: unidades de "linear classification" y "neural networks" del OCW 6.036 (Open Learning Library).

### Understanding Deep Learning (Simon J.D. Prince)
- **Institución o autor**: Simon J.D. Prince (MIT Press, 2023).
- **URL**: https://udlbook.github.io/udlbook — verificada 2026-12-04 (sitio SPA; contenido verificado vía repo oficial). Repo: https://github.com/udlbook/udlbook — verificada 2026-12-04.
- **Tipo**: libro abierto.
- **Cubre**: MLPs, backprop, CNNs, transformers, diffusion models, GANs/VAEs, RL, teoría de generalización; con notebooks de código y slides.
- **Prerrequisitos**: matemáticas universitarias (álgebra lineal, probabilidad, cálculo).
- **Acceso**: PDF gratuito (descarga desde el sitio oficial del libro).
- **Licencia o términos**: CC BY-NC-ND 4.0 (texto completo de la licencia en https://github.com/udlbook/udlbook — archivo LICENSE del repo).
- **Última edición o actualización**: MIT Press 2023; repo con erratas y materiales actualizados (862 commits).
- **Por qué cuenta**: el libro moderno de referencia para aprender DL con rigor y claridad (10k+ estrellas del repo); cubre diffusion y transformers mejor que los clásicos.
- **Uso propuesto**: profundizar + fuente para resúmenes (con atribución; ND impide derivadas).
- **Puntos de entrada**: capítulos 3–4 (redes profundas y backprop) y el capítulo de transformers.

### An Introduction to Statistical Learning (ISL / ISLP)
- **Institución o autor**: Gareth James, Daniela Witten, Trevor Hastie, Robert Tibshirani; Jonathan Taylor (edición Python).
- **URL**: https://www.statlearning.com — verificada 2026-12-04.
- **Tipo**: libro abierto con labs (R y Python).
- **Cubre**: regresión, clasificación, resampling (cross-validation, bootstrap), regularización (ridge/lasso), árboles, SVMs, deep learning (capítulo nuevo de ISLR 2.ª ed.).
- **Prerrequisitos**: estadística básica; menos matemáticas que ESL.
- **Acceso**: gratuito sin registro ("Download the PDFs here" para ISLR 1.ª y 2.ª ed. y ISLP).
- **Licencia o términos**: "© 2021-2023 An Introduction to Statistical Learning. All Rights Reserved." (pie de statlearning.com) — PDF gratuito para uso, sin derechos de reutilización.
- **Última edición o actualización**: ISLR 2.ª edición (2021) y edición Python ISLP (2023).
- **Por qué cuenta**: el estándar de introducción estadística al ML con labs prácticos; referencia habitual en cursos (p. ej., CS189 lo lista como texto).
- **Uso propuesto**: fuente para resúmenes + práctica (labs en Python de ISLP).
- **Puntos de entrada**: capítulos 2–4 (regresión y clasificación) y el lab del capítulo de deep learning (ISLR2).

### The Hundred-Page Machine Learning Book (Andriy Burkov)
- **Institución o autor**: Andriy Burkov.
- **URL**: https://www.themlbook.com — verificada 2026-12-04. Código: https://github.com/aburkov/theMLbook — verificada 2026-12-04 (MIT).
- **Tipo**: libro (140 páginas) con capítulos gratuitos.
- **Cubre**: supervised/unsupervised learning, SVMs, redes neuronales, ensembles, gradient descent, clustering, autoencoders, feature engineering.
- **Prerrequisitos**: dirigido a "a software engineer or scientist aiming to transition into a machine learning engineer" (texto del sitio).
- **Acceso**: modelo "read first, buy later": "download chapters for free, read them and share with friends and colleagues"; ebook Leanpub (precio mínimo 20 USD) y papel en Amazon.
- **Licencia o términos**: sin licencia abierta del texto ("Copyright © Andriy Burkov 2019—2026"); el código de las figuras es MIT (LICENSE del repo theMLbook).
- **Última edición o actualización**: original 2019; el sitio lista secuelas nuevas del autor (The Hundred-Page Language Models Book, 2025; Hundred-Page Deep RL Book, anunciado para diciembre de 2026).
- **Por qué cuenta**: la mejor síntesis corta de ML clásico para programadores; lectura recomendada como "primera semana" de cualquier ruta.
- **Uso propuesto**: fuente para resúmenes (capítulos gratuitos) + profundizar comprando.
- **Puntos de entrada**: capítulos gratuitos de fundamentos (supervised learning, gradient descent).

### Probabilistic Machine Learning (serie, Kevin Murphy)
- **Institución o autor**: Kevin Patrick Murphy (UBC; MIT Press).
- **URL**: https://probml.github.io/pml-book — verificada 2026-12-04; página del libro 1: https://probml.github.io/pml-book/book1.html — verificada 2026-12-04; libro 2: https://probml.github.io/pml-book/book2.html — verificada 2026-12-04.
- **Tipo**: libro abierto (dos volúmenes) con colabs.
- **Cubre**: libro 1 "An Introduction" (MIT Press 2022): fundamento probabilístico completo del ML; libro 2 "Advanced Topics" (MIT Press 2023): grafos, deep generative, RL, teoría. Código de figuras en colabs (pyprobml).
- **Prerrequisitos**: matemáticas universitarias sólidas (probabilidad, álgebra lineal).
- **Acceso**: PDFs borrador gratuitos (borrador del libro 1 fechado 2025-04-18; del libro 2, 2025-12-10).
- **Licencia o términos**: "CC-BY-NC-ND license" (indicado en ambas páginas de libro).
- **Última edición o actualización**: borradores actualizados en 2025.
- **Por qué cuenta**: la referencia probabilística moderna más completa; sucesor canónico del clásico de 2012.
- **Uso propuesto**: profundizar (referencia).
- **Puntos de entrada**: primeros capítulos del libro 1 (probabilidad, modelos generativos para clasificación).

### Understanding Machine Learning: From Theory to Algorithms
- **Institución o autor**: Shai Shalev-Shwartz y Shai Ben-David (Cambridge University Press, 2014).
- **URL**: https://www.cs.huji.ac.il/~shais/UnderstandingMachineLearning/understanding-machine-learning-theory-algorithms.pdf — verificada 2026-12-04 (HTTP 200, PDF oficial en página del autor, Hebrew University).
- **Tipo**: libro abierto (PDF gratuito en página del autor).
- **Cubre**: teoría del aprendizaje (PAC, VC, SGD, kernels, regularización) y algoritmos.
- **Prerrequisitos**: matemáticas formales (demostraciones, probabilidad).
- **Acceso**: gratuito sin registro (PDF del autor).
- **Licencia o términos**: no encontrada (el PDF se ofrece libremente sin declaración de licencia).
- **Última edición o actualización**: publicado 2014 (PDF del autor sin cambios posteriores declarados).
- **Por qué cuenta**: el libro de teoría de ML más usado; complemento riguroso para los capítulos teóricos.
- **Uso propuesto**: profundizar (teoría, opcional en el piloto).
- **Puntos de entrada**: capítulos 1–6 (modelo PAC y aprendizajes básicos).

### Deep Learning (Goodfellow, Bengio, Courville)
- **Institución o autor**: Ian Goodfellow, Yoshua Bengio, Aaron Courville (MIT Press, 2016).
- **URL**: https://www.deeplearningbook.org — verificada 2026-12-04.
- **Tipo**: libro abierto (lectura HTML gratuita).
- **Cubre**: matemáticas base (parte I), DL clásico (MLPs, regularización, optimización, CNNs, RNNs) y perspectiva de investigación (parte III).
- **Prerrequisitos**: álgebra lineal, probabilidad, cálculo numérico (incluidos en la parte I).
- **Acceso**: gratuito sin registro ("The online version of the book is now complete and will remain available online for free"); sin PDF ("our contract with MIT Press forbids distribution of too easily copied electronic formats").
- **Licencia o términos**: sin licencia abierta; web con protección ligera por contrato con MIT Press (declarado en el sitio).
- **Última edición o actualización**: 2016; sin actualizaciones desde entonces (congelado).
- **Por qué cuenta**: la referencia histórica del DL (decenas de miles de citas); sigue siendo útil para fundamentos y optimización, pero no cubre transformers.
- **Uso propuesto**: profundizar (fundamentos y optimización).
- **Puntos de entrada**: parte I (aplicado: álgebra, numérico, ML básico) y capítulos 6–8.

### Grokking Machine Learning (Luis G. Serrano)
- **Institución o autor**: Luis G. Serrano (Manning; prólogo de Sebastian Thrun).
- **URL**: https://www.manning.com/books/grokking-machine-learning — verificada 2026-12-04. Repo oficial de código: https://github.com/luisguiserrano/manning — verificada 2026-12-04.
- **Tipo**: libro con código (Python estándar).
- **Cubre**: ML con solo Python y "high school-level math": regresión, clasificación, redes neuronales, árboles, ensembles, NLP básico.
- **Prerrequisitos**: "For readers who know basic Python. No machine learning knowledge necessary" (texto de la página).
- **Acceso**: libro de pago; excerpt gratuito y audio del capítulo 1 en liveBook; segunda edición disponible en MEAP ("this edition is free when you purchase ... Second Edition"). Código completo gratuito en el repo.
- **Licencia o términos**: copyright Manning ("© 2026 Manning Publications Co. All rights reserved"); repo de código sin archivo LICENSE (no encontrada).
- **Última edición o actualización**: 1.ª ed. noviembre de 2021; 2.ª ed. en MEAP activa.
- **Por qué cuenta**: la introducción más intuitiva en libro (autor del canal Serrano.Academy); útil para lectores que necesitan la intuición antes del rigor.
- **Uso propuesto**: profundizar (opcional, de pago) para el tramo de introducción.
- **Puntos de entrada**: capítulo 1 (resumen gratuito) y notebooks del repo.

### CMU 10-701 Introduction to Machine Learning (+ notas de Tom Mitchell)
- **Institución o autor**: Carnegie Mellon University (edición verificada: Spring 2024, Henry Chai; libro clásico de referencia del área: Tom Mitchell, "Machine Learning", 1997).
- **URL**: sitio Spring 2024: https://www.cs.cmu.edu/~hchai2/courses/10701 — verificada 2026-12-04. Página del libro de Mitchell: https://www.cs.cmu.edu/~tom/mlbook.html — verificada 2026-12-04 (HTTP 200).
- **Tipo**: notas de clase (slides públicos con versiones anotadas).
- **Cubre**: fundamentos de ML de CMU (regresión, clasificación, árboles, SVMs, Bayes, redes neuronales); nivel PhD/master.
- **Prerrequisitos**: Python, probabilidad/estadística, matemática discreta, cálculo/álgebra lineal "with a grade of 'C' or higher"; "You must strictly adhere to these pre-requisites!" (texto del syllabus).
- **Acceso**: slides públicos; vídeos solo en Canvas interno ("Lectures will be recorded ... hosted on Canvas").
- **Licencia o términos**: no encontrada (syllabus con reglas académicas, sin licencia de contenido).
- **Última edición o actualización**: Spring 2024 (sitio más reciente verificado).
- **Por qué cuenta**: CMU es el programa de ML número uno; los slides anotados son material de calidad para consultar temas concretos.
- **Uso propuesto**: profundizar (referencia por temas).
- **Puntos de entrada**: slides de perceptrón/regresión logística y de SVMs (con versión "Inked").

### Berkeley CS189/289A Introduction to Machine Learning (+ notas de Shewchuk)
- **Institución o autor**: UC Berkeley (sitio general del curso; notas de Jonathan Shewchuk, Spring 2025).
- **URL**: https://eecs189.org — verificada 2026-12-04 (lista ediciones hasta Fall 2026). Notas de Shewchuk: https://people.eecs.berkeley.edu/~jrs/189/ — verificada 2026-12-04 (Spring 2025).
- **Tipo**: notas de clase + curso.
- **Cubre**: teoría y algoritmos de ML (clasificación, regresión, density estimation, reducción dimensional, clustering) con rigor matemático; notas completas del semestre (25 clases), 7 homeworks, exámenes 2013–2025 con soluciones.
- **Prerrequisitos**: "Multivariable calculus: MATH 53", "Linear algebra: MATH 54", "Probability and discrete mathematics: COMPSCI 70" (texto de la página).
- **Acceso**: gratuito sin registro (notas, homeworks y exámenes de la sección de Shewchuk; vídeos de su sección también enlazados).
- **Licencia o términos**: no encontrada (footer: "Copyright ©2026, Regents of the University of California").
- **Última edición o actualización**: notas Spring 2025; sitio del curso con oferta Fall 2026.
- **Por qué cuenta**: las notas de Shewchuk son una de las mejores referencias abiertas en inglés de ML con base matemática; exámenes públicos para práctica.
- **Uso propuesto**: profundizar + práctica (exámenes y homeworks).
- **Puntos de entrada**: las notas completas (PDF único con índice) y los exámenes con soluciones.

### Stanford CS230: Deep Learning
- **Institución o autor**: Stanford University (Andrew Ng, Kian Katanforoosh).
- **URL**: https://cs230.stanford.edu — verificada 2026-12-04.
- **Tipo**: curso (contenido central vía Deep Learning Specialization en Coursera).
- **Cubre**: CNNs, RNNs, DL aplicado; el contenido de vídeos está en la Deep Learning Specialization de deeplearning.ai ("You will watch videos at home, solve quizzes and programming assignments hosted on online notebooks").
- **Prerrequisitos**: probabilidad (CS109), álgebra lineal (MATH 51), programación no trivial (texto de la página).
- **Acceso**: gratuito sin registro para los vídeos de lecturas de Fall 2018 enlazados en el sitio; el contenido Coursera requiere invitación (Stanford) o cuenta Coursera de pago/auditoría.
- **Licencia o términos**: no encontrada (footer: "Copyright © 2026. - Stanford University. All rights reserved").
- **Última edición o actualización**: sitio con copyright 2026; vídeos públicos de Fall 2018.
- **Por qué cuenta**: puente entre Stanford y la Deep Learning Specialization; los vídeos de 2018 siguen siendo válidos para fundamentos.
- **Uso propuesto**: profundizar (si se opta por la especialización de DL en Coursera).
- **Puntos de entrada**: lecturas públicas de Fall 2018 (CNNs y RNNs).

### Stanford CS329S: Machine Learning Systems Design
- **Institución o autor**: Stanford University (Chip Huyen).
- **URL**: https://stanford-cs329s.github.io — verificada 2026-12-04 (Winter 2022).
- **Tipo**: notas de clase (syllabus con slides, notas intensivas, assignments y final projects públicos).
- **Cubre**: diseño de sistemas de ML en producción: datos, modelado, despliegue, monitoring; origen del libro "Designing Machine Learning Systems".
- **Prerrequisitos**: programación no trivial, "Good understanding of machine learning algorithms (e.g. at least one of CS229, CS230, CS231N, CS224N or equivalent)", framework (TensorFlow/PyTorch/JAX) (texto de la página).
- **Acceso**: gratuito sin registro (materiales declarados públicos en la página); vídeos del año solo para estudiantes ("We won't know untile [sic] the end of the course").
- **Licencia o términos**: no encontrada (honor code del curso, sin licencia de contenido).
- **Última edición o actualización**: Winter 2022 (sin ofertas posteriores verificadas; el curso parece descontinuado).
- **Por qué cuenta**: el primer curso universitario dedicado a ML en producción; sus notas siguen siendo el mejor material abierto del tema.
- **Uso propuesto**: fuente para resúmenes (MLOps) + profundizar.
- **Puntos de entrada**: notas de las semanas de "data engineering" y "deployment".

### CMU 10-708 Probabilistic Graphical Models
- **Institución o autor**: Carnegie Mellon University (Eric P. Xing).
- **URL**: https://www.cs.cmu.edu/~epxing/Class/10708-20/ — verificada 2026-12-04 (Spring 2020).
- **Tipo**: notas de clase.
- **Cubre**: PGMs: Bayesian/Markov networks, inferencia, aprendizaje estructural, temas avanzados.
- **Prerrequisitos**: curso de graduate-level; base de probabilidad y ML (no detallados en la página consultada).
- **Acceso**: gratuito sin registro (sitio con lecturas); la página no detalla qué materiales quedan abiertos.
- **Licencia o términos**: no encontrada.
- **Última edición o actualización**: sitio Spring 2020 (generado con jemdoc); sin ediciones posteriores verificadas.
- **Por qué cuenta**: la referencia docente estándar en PGMs; útil solo como profundización teórica especializada.
- **Uso propuesto**: profundizar (opcional y avanzado).
- **Puntos de entrada**: lecturas de representación (Bayesian networks).

### Berkeley EECS 182/282A: Deep Neural Networks (antes CS182/CS282)
- **Institución o autor**: UC Berkeley (renumerado desde CS182/CS282A; edición histórica conocida: Sergey Levine, Spring 2021, con playlist pública en YouTube).
- **URL**: https://berkeley-cs182.github.io/fa26 — verificada 2026-12-04 (Fall 2026). Sitio histórico: https://cs182sp21.github.io — no re-verificado esta fecha (referenciado como edición Spring 2021).
- **Tipo**: curso (assignments públicos; sin grabaciones en Fall 2026: "Lectures will not be recorded this semester").
- **Cubre**: fundamentos y diseño de redes neuronales profundas; HW0 público desde agosto de 2026.
- **Prerrequisitos**: página remite al syllabus (contenido no mostrado en la consulta).
- **Acceso**: gratuito sin registro para schedule/syllabus/homework; resto vía Gradescope/Ed interna.
- **Licencia o términos**: no encontrada (footer: "Copyright ©2026, Regents of the University of California").
- **Última edición o actualización**: Fall 2026 (plantilla Just the Class).
- **Por qué cuenta**: curso de DL de Berkeley con assignments de calidad; útil sobre todo por sus homeworks públicos.
- **Uso propuesto**: práctica (assignments), si se quiere un nivel universitario formal.
- **Puntos de entrada**: HW0 y syllabus de Fall 2026.

### MIT 6.5940: TinyML and Efficient AI Computing
- **Institución o autor**: MIT HAN Lab (Song Han).
- **URL**: https://hanlab.mit.edu/course — verificada 2026-12-04 (Fall 2026; nota: `efficientml.ai` redirige aquí y `han-lab.mit.edu` no resuelve). Edición con materiales públicos: https://hanlab.mit.edu/courses/2024-fall-65940 — verificada 2026-12-04.
- **Tipo**: curso con video + slides públicos.
- **Cubre**: DL eficiente: pruning, quantization, NAS, LLM efficiency; "Students will gain hands-on experience" con proyectos reales.
- **Prerrequisitos**: página remite al sitio del curso; nivel graduate (experiencia previa de DL).
- **Acceso**: gratuito sin registro para slides (PDF) y vídeos (YouTube; "live.efficientml.ai" enlaza la playlist).
- **Licencia o términos**: no encontrada (footer: "Copyright © MIT Han Lab").
- **Última edición o actualización**: Fall 2026; nombre actual "TinyML and Efficient AI Computing" (antes "TinyML and Efficient Deep Learning Computing").
- **Por qué cuenta**: la referencia docente en IA eficiente/quantization; vídeos y slides públicos cada año.
- **Uso propuesto**: profundizar (MLOps/inferencia eficiente).
- **Puntos de entrada**: lecturas de quantization y LLM efficiency de Fall 2024.

### Microsoft ML for Beginners
- **Institución o autor**: Microsoft (curriculum open source).
- **URL**: https://github.com/microsoft/ML-For-Beginners — verificada 2026-12-04.
- **Tipo**: guía o documentación (curriculum: "12 weeks, 26 lessons, 52 quizzes, classic Machine Learning for all").
- **Cubre**: ML clásico con quizzes, proyectos y lecciones estructuradas en 12 semanas (scikit-learn, Python).
- **Prerrequisitos**: ninguno declarado (nivel principiante).
- **Acceso**: gratuito sin registro.
- **Licencia o términos**: MIT (https://github.com/microsoft/ML-For-Beginners/blob/main/LICENSE).
- **Última edición o actualización**: repo activo (commits hasta diciembre de 2026).
- **Por qué cuenta**: curriculum completo y licenciable (MIT) para estructurar temas de ML clásico.
- **Uso propuesto**: fuente para resúmenes (estructura temática) + práctica ligera.
- **Puntos de entrada**: unidades 1–6 (intro, historia, justicia, datos).

### Full Stack Deep Learning / The Full Stack
- **Institución o autor**: Charles Frye, Sergey Karayev, Josh Tobin y equipo.
- **URL**: https://fullstackdeeplearning.com — verificada 2026-12-04.
- **Tipo**: taller o bootcamp (curso con video + labs).
- **Cubre**: FSDL 2022: cuándo usar ML, infraestructura y tooling, testing/troubleshooting, data management, deployment, continual learning, foundation models, ética; LLM Bootcamp (2023): prompt engineering, LLMOps, UX, agents.
- **Prerrequisitos**: experiencia programando y ML básico (declarado en ediciones previas del curso).
- **Acceso**: gratuito sin registro ("We are excited to share this course with you for free") — lecturas, slides y labs en YouTube.
- **Licencia o términos**: no encontrada.
- **Última edición o actualización**: sitio reorientado como "The Full Stack"; últimas ediciones: LLM Bootcamp (2023) y FSDL 2022. Sin nuevos cohorts verificados.
- **Por qué cuenta**: el bootcamp de referencia en producción de ML; materiales completos y gratuitos aunque archivados.
- **Uso propuesto**: fuente para resúmenes (MLOps) + profundizar.
- **Puntos de entrada**: lecturas de FSDL 2022 "Data Management" y "Deployment".

### ML Zoomcamp (DataTalksClub)
- **Institución o autor**: DataTalks.Club (Alexey Grigorev).
- **URL**: https://github.com/DataTalksClub/machine-learning-zoomcamp — verificada 2026-12-04 (repo activo; actualizado 2026-12-04).
- **Tipo**: taller o bootcamp (4 meses, "Learn ML engineering for free in 4 months!").
- **Cubre**: regresión, clasificación, árboles, redes neuronales, un capstone; con homeworks y proyectos.
- **Prerrequisitos**: Python y algo de experiencia (declarado en el repo).
- **Acceso**: gratuito (materiales y cohort con registro opcional en su web).
- **Licencia o términos**: no encontrada en el repo (sin archivo LICENSE ni mención).
- **Última edición o actualización**: edición 2025/2026 activa (commits a 2026-12-04).
- **Por qué cuenta**: el bootcamp gratuito de ML engineering más seguido (15k+ estrellas); muy práctico y en formato cohort.
- **Uso propuesto**: práctica (homeworks y capstone) + fuente para resúmenes.
- **Puntos de entrada**: módulos 1–3 (regresión y clasificación) y el capstone.

### MLOps Zoomcamp (DataTalksClub)
- **Institución o autor**: DataTalks.Club (Alexey Grigorev y equipo).
- **URL**: https://github.com/DataTalksClub/mlops-zoomcamp — verificada 2026-12-04 (repo activo; actualizado 2026-12-04).
- **Tipo**: taller o bootcamp (9 semanas + proyecto).
- **Cubre**: experiment tracking, orchestration, despliegue de modelos, monitoring, best practices (MLflow, Airflow/Kestra, Docker, Evidently...).
- **Prerrequisitos**: haber hecho (o saber) ML básico y Python.
- **Acceso**: gratuito (materiales; cohort con registro opcional).
- **Licencia o términos**: no encontrada en el repo.
- **Última edición o actualización**: ediciones 2024–2026 activas.
- **Por qué cuenta**: el curso abierto de MLOps más completo en español-amigable (comunidad hispana activa) y actualizado.
- **Uso propuesto**: práctica (proyecto end-to-end) + fuente para resúmenes (MLOps).
- **Puntos de entrada**: módulos 1–2 (intro MLOps y experiment tracking).

### Made With ML
- **Institución o autor**: Goku Mohandas (Made With ML, ahora parte de Anyscale).
- **URL**: https://madewithml.com — verificada 2026-12-04. Repo: https://github.com/GokuMohandas/Made-With-ML — verificada 2026-12-04.
- **Tipo**: taller o bootcamp (curso de MLOps: "Design · Develop · Deploy · Iterate").
- **Cubre**: diseño de sistemas, datos, entrenamiento y tuning, testing, reproducibilidad, producción (CI/CD, monitoring), alrededor del fine-tuning de un LLM.
- **Prerrequisitos**: Python; "Foundations" propio para Python/NumPy/PyTorch.
- **Acceso**: gratuito sin registro para las lecciones (newsletter y cohort opcionales).
- **Licencia o términos**: MIT en el repo (https://github.com/GokuMohandas/Made-With-ML/blob/main/LICENSE); sitio pide citar contenido (BibTeX en la página).
- **Última edición o actualización**: contenido citado a 2023; footer © 2025 Anyscale; repo activo.
- **Por qué cuenta**: curso de MLOps moderno centrado en LLMs con licencia MIT (reutilizable con atribución).
- **Uso propuesto**: fuente para resúmenes (MLOps) + práctica.
- **Puntos de entrada**: sección "Design" y lecciones de "Testing" y "Production".

### Machine Learning Engineering (Andriy Burkov)
- **Institución o autor**: Andriy Burkov.
- **URL**: https://www.mlebook.com/wiki/doku.php — verificada 2026-12-04.
- **Tipo**: libro abierto (wiki de lectura libre).
- **Cubre**: el ciclo de vida del ML en producción: preparación de datos, feature engineering, entrenamiento, evaluación, deployment, serving, monitoring y mantenimiento.
- **Prerrequisitos**: ML básico (complemento de su libro de 100 páginas).
- **Acceso**: "read-first, buy-later": "you can freely download the book, read it, and share it"; venta posterior en PDF/Kindle/papel.
- **Licencia o términos**: wiki con "CC Attribution-Share Alike 4.0 International" (indicado en la propia wiki).
- **Última edición o actualización**: libro 2020; wiki activa con la licencia vigente.
- **Por qué cuenta**: la única referencia abierta tipo libro sobre ML engineering; CC BY-SA permite adaptar contenido con atribución.
- **Uso propuesto**: fuente para resúmenes (MLOps) + profundizar.
- **Puntos de entrada**: capítulos 7–9 (evaluación, deployment, serving/monitoring).

### Designing Machine Learning Systems (Chip Huyen) y material gratuito asociado
- **Institución o autor**: Chip Huyen (O'Reilly, 2022).
- **URL**: https://huyenchip.com/books/ — verificada 2026-12-04. Repo gratuito de suplementos: https://github.com/chiphuyen/dmls-book — verificada 2026-12-04. Booklet gratuito previo: https://huyenchip.com/machine-learning-systems-design/toc.html (enlazado desde https://github.com/chiphuyen/machine-learning-systems-design — verificada 2026-12-04).
- **Tipo**: libro de pago + guía o documentación gratuita derivada.
- **Cubre**: diseño de sistemas de ML en producción (el libro); suplementos gratuitos: tabla de contenidos, resúmenes por capítulo y reflexiones sobre tooling (repo dmls-book); booklet de 2019 con 27 preguntas de diseño (respuesta en línea gratuita).
- **Prerrequisitos**: ML básico y Python.
- **Acceso**: libro de pago (Amazon/O'Reilly); gratis: repo de suplementos, booklet en línea y "Machine Learning Interviews" ("The book is free and open-source", según huyenchip.com/books/).
- **Licencia o términos**: libro con copyright O'Reilly; repos sin LICENSE (no encontrada); booklet sin declaración de licencia.
- **Última edición o actualización**: libro 2022; repo activo; misma autora publicó "AI Engineering" (O'Reilly, 2025), de pago.
- **Por qué cuenta**: el libro de referencia en sistemas de ML; Chip Huyen es además la autora de las notas de CS329S.
- **Uso propuesto**: profundizar (de pago); fuente para resúmenes vía los suplementos gratuitos.
- **Puntos de entrada**: resúmenes por capítulo del repo dmls-book; booklet toc.html.

## Recursos nuevos (2023–2026)

### Stanford CS336: Language Modeling from Scratch
- **Institución o autor**: Stanford University (Tatsunori Hashimoto, Percy Liang).
- **URL**: http://cs336.stanford.edu — verificada 2026-12-04 (Spring 2025-26; `stanford-cs336.github.io` redirige aquí). Org de código: https://github.com/stanford-cs336 — referenciada por el sitio.
- **Tipo**: curso con video + assignments públicos.
- **Cubre**: construir un language model desde cero (tokenizers, arquitecturas, training a escala, sistemas/inferencia); "The amount of code you will write will be at least an order of magnitude greater than for other classes".
- **Prerrequisitos**: Python avanzado, PyTorch y eficiencia en GPU, cálculo/álgebra lineal, probabilidad y curso previo de ML (texto de la página).
- **Acceso**: gratuito sin registro (playlist de grabaciones en YouTube y PDFs de lecturas y assignments públicos).
- **Licencia o términos**: no encontrada en la página del curso.
- **Última edición o actualización**: Spring 2025-26 (en curso en la fecha de consulta).
- **Por qué cuenta**: el curso universitario nuevo más relevante (2024–2026) para programadores que quieren entender los LLM desde el código.
- **Uso propuesto**: profundizar (tramo de LLMs de la ruta).
- **Puntos de entrada**: Assignment 1 (basics) y las primeras lecturas de tokenization.

### CMU 10-414/714: Deep Learning Systems (dlsyscourse.org)
- **Institución o autor**: Carnegie Mellon University (Tianqi Chen; edición Fall 2026 contacta también a Tim Dettmers).
- **URL**: https://dlsyscourse.org — verificada 2026-12-04 (Fall 2026).
- **Tipo**: curso con video + laboratorios (construyes una librería completa, "Needle").
- **Cubre**: autodiff, kernels eficientes, CNNs/RNNs/self-attention, modelos generativos, optimización CUDA/C++.
- **Prerrequisitos**: programación de sistemas (15-213), álgebra lineal, cálculo/probabilidad, Python y C++, experiencia previa de ML; "Homework 0 serves as a diagnostic test".
- **Acceso**: gratuito sin registro para grabaciones ("2022 course recordings available on YouTube") y homeworks públicos; autograder interno.
- **Licencia o términos**: no encontrada.
- **Última edición o actualización**: Fall 2026 (curso activo desde 2021/2022 con materiales públicos).
- **Por qué cuenta**: para un programador, "entender DL construyendo PyTorch" es insuperable; muy demandado en la industria de infraestructura de ML.
- **Uso propuesto**: profundizar (tramo de sistemas/inferencia).
- **Puntos de entrada**: lecture 1 + Homework 0/1 (autodiff desde cero).

### Large Language Model Agents MOOC (Berkeley RDI)
- **Institución o autor**: UC Berkeley (Dawn Song; co-instructores invitados de Google DeepMind y Meta FAIR).
- **URL**: https://llmagents-learning.org/sp25 — verificada 2026-12-04 (derivado del MOOC de Fall 2024).
- **Tipo**: MOOC (grabaciones públicas + slides descargables).
- **Cubre**: razonamiento (inference-time y post-training), planificación, tool use/function calling, agentes y workflows, code generation, teoremas.
- **Prerrequisitos**: fundamentos de ML/LLMs (nivel intermedio).
- **Acceso**: gratuito con registro opcional ("You are more than welcome to just watch the lectures and audit the course!"); certificado opcional por niveles.
- **Licencia o términos**: no encontrada.
- **Última edición o actualización**: Spring 2025 (curso concluido; heredero del MOOC de Fall 2024).
- **Por qué cuenta**: el MOOC universitario gratuito más completo sobre agentes LLM (2024–2025), con ponentes de laboratorios líderes.
- **Uso propuesto**: profundizar (tramo de agentes).
- **Puntos de entrada**: sesiones de "Agentic workflow, tool use, and functional calling".

### Hugging Face Learn (LLM Course y cursos asociados)
- **Institución o autor**: Hugging Face.
- **URL**: https://huggingface.co/learn — verificada 2026-12-04.
- **Tipo**: guía o documentación / cursos interactivos (notebooks).
- **Cubre**: 12 cursos listados: LLM Course, Agents Course, Deep RL Course, Computer Vision, Audio, Diffusion, "a smol course" (post-training), Open-Source AI Cookbook, ML for Games/3D, Robotics, Context Course.
- **Prerrequisitos**: Python (los cursos prácticos usan la librería de HF).
- **Acceso**: gratuito (sección Learn; login solo para funciones de la plataforma).
- **Licencia o términos**: no encontrada en la página de Learn (TOS general del sitio en el pie; cada repo de curso puede tener licencia propia).
- **Última edición o actualización**: catálogo activo en 2026 (Agent Course y "a smol course" son de 2025).
- **Por qué cuenta**: la vía abierta más actualizada (2024–2026) para transformer/LLM/agentes con código real del ecosistema open source.
- **Uso propuesto**: práctica + fuente para resúmenes (tramo LLM/agents).
- **Puntos de entrada**: LLM Course (capítulos de transformers y fine-tuning) y Agents Course.

### The Little Book of Deep Learning (François Fleuret)
- **Institución o autor**: François Fleuret (Universidad de Ginebra).
- **URL**: https://fleuret.org/lbdl/ — verificada 2026-12-04.
- **Tipo**: libro abierto (PDF gratuito, formato móvil/A5).
- **Cubre**: MLPs, backprop, convoluciones, attention/Transformers, RNNs, fine-tuning, RLHF; v1.3 añade "a section about large-scale training"; v1.2 añadió prompt engineering, quantization, low-rank adapters, model merging.
- **Prerrequisitos**: "readers with a STEM background" (texto de la página).
- **Acceso**: gratuito sin registro (PDFs descargables); paperback de pago (9 USD vía lulu.com; las copias de 40 USD en Amazon son no oficiales, según el autor).
- **Licencia o términos**: "It is distributed under a non-commercial Creative Commons license" (declarado en fleuret.org/lbdl/).
- **Última edición o actualización**: v1.3, actualizada el 12 de mayo de 2026.
- **Por qué cuenta**: síntesis DL muy actualizada y mantenida (2026); excelente como referencia rápida.
- **Uso propuesto**: fuente para resúmenes + profundizar.
- **Puntos de entrada**: capítulos de MLP/backprop y de attention.

### Deep Learning Tuning Playbook (Google Research)
- **Institución o autor**: Varun Godbole, George E. Dahl, Justin Gilmer, Christopher J. Shallue, Zachary Nado (Google Research Brain Team; Shallue, Harvard).
- **URL**: https://github.com/google-research/tuning_playbook — verificada 2026-12-04 (30,5k estrellas).
- **Tipo**: guía o documentación ("living document").
- **Cubre**: metodología científica para tuning de DL: arquitectura, optimizador, batch size, diseño de estudios de tuning, training length, input pipeline, evaluación y checkpointing.
- **Prerrequisitos**: experiencia básica entrenando modelos de DL.
- **Acceso**: gratuito sin registro.
- **Licencia o términos**: existe LICENSE en el repo pero GitHub lo clasifica como no estándar ("Other"/NOASSERTION); el README aclara "This is not an officially supported Google product".
- **Última edición o actualización**: publicado en 2023; mantenido como documento vivo.
- **Por qué cuenta**: la guía práctica de referencia (2023) para la parte de "entrenar bien modelos" que casi todos los cursos omiten.
- **Uso propuesto**: fuente para resúmenes + guía de práctica.
- **Puntos de entrada**: secciones "A scientific approach to improving model performance" y "Efficient tuning".

### The Hundred-Page Language Models Book (Andriy Burkov)
- **Institución o autor**: Andriy Burkov.
- **URL**: repo oficial: https://github.com/aburkov/theLMbook — verificada 2026-12-04 (2,2k estrellas).
- **Tipo**: libro (con código de ejemplos en el repo).
- **Cubre**: language models (desde n-gramas a transformers) en el formato "100 páginas" del autor.
- **Prerrequisitos**: Python; el repo incluye "Local setup" para ejecutar los ejemplos.
- **Acceso**: libro de pago en venta; código de ejemplos gratuito en GitHub.
- **Licencia o términos**: no encontrada en el repo (sin LICENSE).
- **Última edición o actualización**: 2025.
- **Por qué cuenta**: síntesis nueva (2025) de LLMs desde cero por el autor de los "100-page books"; puente entre ML clásico y LLMs.
- **Uso propuesto**: profundizar (opcional) + práctica vía repo.
- **Puntos de entrada**: ejemplos de SET UP.md del repo.

### 3Blue1Brown — serie Neural Networks
- **Institución o autor**: Grant Sanderson (3Blue1Brown).
- **URL**: https://www.3blue1brown.com/topics/neural-networks — verificada parcialmente 2026-12-04 (página activa, tema "Neural Networks" presente; el listado de episodios no pudo extraerse por el renderizado JS).
- **Tipo**: curso con video (visual, YouTube).
- **Cubre**: intuición de redes neuronales, gradient descent, backpropagation; el canal añadió en años recientes episodios sobre GPT/attention (detalles no confirmados en la página por JS).
- **Prerrequisitos**: ninguno (intuición visual).
- **Acceso**: gratuito sin registro (YouTube; página sin paywall, con Patreon opcional).
- **Licencia o términos**: no encontrada (© 2026 Grant Sanderson sin licencia declarada).
- **Última edición o actualización**: serie con episodios hasta 2024–2025 (no confirmado en la página).
- **Por qué cuenta**: las animaciones de referencia para construir intuición previa a cualquier curso; complemento ideal de los capítulos 1–2 de la ruta.
- **Uso propuesto**: fuente para resúmenes (visual) y motivación.
- **Puntos de entrada**: episodios 1–3 de la serie (what is a neural network, gradient descent, backpropagation).

## Movimientos, renombrados y enlaces caídos

- **Papers with Code — retirado**: `https://paperswithcode.com` responde 302 y redirige a `https://huggingface.co/papers/trending` (verificado con curl, 2026-12-04). El sitio ya no opera de forma independiente; los enlaces a PwC deben migrarse a Hugging Face Papers o eliminarse.
- **"Neural Networks and Deep Learning" (Michael Nielsen) — retirado por el autor**: `http://neuralnetworksanddeeplearning.com` muestra (noviembre de 2026) la nota: "I don't wish to help (even in a very small way) train people to contribute to this work, and so I've taken the book down". Descartado como recurso.
- **MIT 6.036 → 6.390**: el curso "Introduction to Machine Learning" del MIT es ahora **6.390** (sitio introml.mit.edu, Fall 2026; el pie habla de "6.390 (formerly 6.036) course staff"). La versión 6.036 Fall 2020 sigue disponible en OpenCourseWare.
- **Berkeley CS182/CS282A → EECS 182/282A**: "Deep Neural Networks" se ofrece en Fall 2026 con la nueva numeración (berkeley-cs182.github.io/fa26).
- **MIT 6.5940 renombrado**: de "TinyML and Efficient Deep Learning Computing" a **"TinyML and Efficient AI Computing"** (hanlab.mit.edu/course, Fall 2026). Además, el dominio `han-lab.mit.edu` no resuelve (DNS); el correcto es `hanlab.mit.edu`, y `efficientml.ai` redirige allí.
- **Full Stack Deep Learning → "The Full Stack"**: el sitio se reorientó a cursos de LLM (LLM Bootcamp 2023); el curso FSDL 2022 sigue disponible gratuitamente pero no hay ediciones nuevas.
- **book.fast.ai → course.fast.ai**: la URL del libro responde con una página que redirige al curso; el contenido libre del libro vive en el repo `fastai/fastbook`.
- **Stanford CS229 con acceso restringido**: los documentos del sitio actual requieren "logged into your Stanford email"; las "Course Notes" oficiales compiladas siguen públicas en `https://cs229.stanford.edu/main_notes.pdf`.
- **Stanford CS329S descontinuado**: última edición verificada Winter 2022; sin ofertas posteriores. Su material derivó en el libro "Designing Machine Learning Systems".
- **r2d3.us ("A Visual Introduction to Machine Learning", visualización asociada al Polo Club de Georgia Tech) — caído**: HTTP 522 (error de origen Cloudflare) en varios intentos el 2026-12-04; no verificada. La afiliación exacta al Polo Club no pudo confirmarse por estar el sitio caído.
- **CMU 10-701 sitio raíz vacío**: `https://www.cs.cmu.edu/~10701/` es un listado de directorio sin contenido; el sitio vigente verificado es el de Spring 2024 (`~hchai2/courses/10701`).

## Vacíos

- **Material de calidad en español**: no se encontró (ni se verificó) ningún recurso abierto de calidad en español para ML/DL/MLOps; todo lo verificado está en inglés. El resumen breve en español de ML-ING cubre exactamente este hueco.
- **Curso abierto y actualizado de ML en producción con licencia clara**: FSDL está archivado (2022/2023) y sin licencia; los zoomcamps están activos pero sin licencia declarada; Made With ML (MIT) es la excepción parcial.
- **Libro abierto gratuito completo sobre sistemas de ML/inferencia**: lo más cercano son las notas de CS329S (2022, sin licencia) y los suplementos gratuitos de DMS; el libro completo es de pago.
- **Visualizaciones interactivas de ML en español o reutilizables sin restricción NC**: MLU-Explain (CC BY-SA) y TF Playground (Apache) lo cubren parcialmente; r2d3.us está caída y otras visualizaciones citadas del Polo Club no pudieron verificarse.
- **Práctica guiada de "clasico ML" con licencia abierta y en español**: Kaggle Learn es JS-cerrado (sin licencia verificable) y los zoomcamps no declaran licencia; falta un banco de ejercicios propio derivado de fuentes con licencia compatible (p. ej., d2l.ai o MIT 6.S191).

## Tu recomendación

Los 10 recursos para el piloto:

1. **Neural Networks: Zero to Hero** (Karpathy) — la experiencia "programador entra a ML" perfecta: todo se construye en código.
2. **fast.ai Practical Deep Learning + fastbook** — resultados reales desde la primera sesión; libro libre con código GPL.
3. **Machine Learning Specialization (Ng)** — estructura clásica de intro con labs; auditoría gratuita.
4. **Google ML Crash Course** — onboarding corto y gratuito para los primeros días.
5. **Dive into Deep Learning (d2l.ai)** — libro-referencia con notebooks ejecutables y licencia CC BY-SA, ideal para derivar resúmenes.
6. **CS229 Course Notes + playlist oficial** — la teoría clásica en PDF público y vídeos de Ng.
7. **CS231n notes (cs231n.github.io)** — las mejores notas abiertas de DL aplicado (licencia MIT).
8. **MIT 6.S191** — DL moderno (LLMs, diffusion) cada año, con licencia MIT explícita para los materiales.
9. **MLU-Explain + TensorFlow Playground** — visualizaciones interactivas con licencias permisivas para incrustar en la app.
10. **ML Zoomcamp + Made With ML** — tramo práctico de ML engineering/MLOps, activos y gratuitos.

Con esto, cada tema de la ruta tiene: un resumen fuente (d2l/CS231n/MLU), práctica (Karpathy/fast.ai/zoomcamps) y profundización (CS229/6.S191).

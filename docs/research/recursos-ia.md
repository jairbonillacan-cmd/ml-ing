# Recursos verificados — Inteligencia Artificial
_Fecha: 2026-12-04. Investigación para el plan de recursos de ML-ING._

## Resumen

**Conteo:** 50 recursos documentados — 48 con URL principal verificada abriéndola directamente (WebFetch / curl / API de GitHub), 2 con verificación parcial (el libro *Natural Language Processing with Transformers* en O'Reilly devuelve 403; el sitio de *Building AI* no renderiza sin JavaScript). Descartados: 0. Además se detectó 1 enlace caído relevante (ai.berkeley.edu) y 6 movimientos o renombrados.

Hallazgos clave:

- La oferta universitaria abierta está muy viva y actualizada: Stanford CS221 (Autumn 2026), CS224N (Winter 2026, con Diyi Yang y Yejin Choi), CS234 (Winter 2026), CS285 (grabaciones de Spring 2026) y CS336 (Spring 2025-26) están todas en curso con materiales públicos.
- Stanford CS336 "Language Modeling from Scratch" es el recurso universitario nuevo más completo para programadores: 19 clases con PDF y playlist pública de YouTube, y las 5 asignaciones publicadas en GitHub con licencia permisiva de Stanford.
- Hugging Face reorganizó su formación: el antiguo "NLP Course" es hoy el "LLM Course" (12 capítulos, Apache 2.0) y hay cursos nuevos de Agents, MCP (con Anthropic), "a smol course" y "Context Course"; todos gratuitos y casi todos Apache 2.0 o MIT.
- El hub clásico de los proyectos Pac-Man de CS188 (ai.berkeley.edu) devuelve 404: los proyectos viven ahora en el sitio por semestre (p. ej., Fall 2025, proyectos 0–5 enlazados).
- CMU renumeró 11-667 Large Language Models a 11-766 "Large Language Model Applications" (Spring 2026) y 11-711 Advanced NLP movió su web de phontron.com a cmu-l3.github.io (Fall 2025, Sean Welleck).
- "Speech and Language Processing" (Jurafsky y Martin) sigue en borrador gratuito y muy vigente (versión del 19 de agosto de 2026); es la mejor fuente de profundización teórica con términos de uso flexibles para docencia.
- Sebastián Raschka tiene ahora dos líneas "from scratch": LLMs-from-scratch (repo libre, Apache 2.0, ~110k estrellas) y la nueva Reasoning-from-scratch (libro de pago en Manning, código Apache 2.0 y curso de YouTube gratuito).
- Las plataformas de proveedores irrumpieron como recurso nuevo y gratuito: OpenAI Academy y Anthropic Academy (academy.claude.com) con cursos cortos y tracks por perfil.
- En licencias: casi ningún sitio universitario declara licencia de sus materiales (excepciones: CS50 y MIT OCW con CC BY-NC-SA, David Silver con CC BY-NC); los repos de HF, Microsoft, OpenAI Cookbook y Raschka sí traen Apache 2.0 o MIT.

## Criterios

- **Prestigio verificable:** el recurso pertenece a una universidad o institución de primer nivel o a un autor con trayectoria comprobable (Turing Award, autores de referencias del área), verificado en el dominio oficial.
- **Acceso abierto:** materiales accesibles sin pagar; se distingue entre "gratuito sin registro", "gratuito con registro" y "libro de pago con derivado gratuito".
- **Vigencia:** edición u oferta reciente (idealmente 2024–2026). Los cursos antiguos se marcan como tales.
- **Enfoque práctico:** incluye ejercicios, proyectos o código ejecutable (clave para la propuesta de ML-ING para programadores).
- **Apto para programadores:** requiere o aprovecha saber programar (público del piloto).
- **Licencia explícita:** se buscó en la página del recurso, en el pie de página o en el LICENSE del repo oficial; si no hay, se indica «no encontrado» (nunca se deduce).
- Solo se aceptaron fuentes primarias: dominio de la universidad, repo oficial o sitio del autor. Cada URL se abrió para comprobar que el contenido corresponde al recurso.

## Recursos verificados

Ordenados de más a menos valiosos para una ruta dirigida a programadores que entran a ML e IA.

### Andrej Karpathy: "Neural Networks: Zero to Hero" y charlas sobre LLMs
- **Institución o autor**: Andrej Karpathy (ex Tesla AI director, fundador de OpenAI)
- **URL**: https://karpathy.ai/zero-to-hero.html y https://karpathy.ai/ — verificada 2026-12-04 (la página personal enlista las charlas con sus enlaces de YouTube)
- **Tipo**: curso con video
- **Cubre**: backprop y redes neuronales construidas desde cero (micrograd), modelos de lenguaje a nivel de carácter (makemore), tokenización BPE, "Let's build GPT" (GPT desde cero en ~2 h); charlas: "Intro to Large Language Models" (2023), "Deep Dive into LLMs like ChatGPT" (2025) y "How I use LLMs" (2025)
- **Prerrequisitos**: Python sólido y matemática introductoria (derivadas, gaussiana) según la propia página
- **Acceso**: gratuito sin registro (YouTube)
- **Licencia o términos** (con URL): no declarada en karpathy.ai; aplica YouTube Terms of Service. Sus repos asociados (p. ej., karpathy/nanochat) están bajo MIT en GitHub
- **Última edición o actualización**: serie activa 2020–2025; "Deep Dive into LLMs" es de 2025
- **Por qué cuenta**: autor de máxima reputación en el ecosistema; "Let's build GPT" y "Deep Dive into LLMs" son de los videos técnicos más vistos sobre LLMs; material de entrada estándar para programadores
- **Uso propuesto**: fuente para resúmenes + práctica (seguir los videos escribiendo el código)
- **Puntos de entrada**: "Intro to Large Language Models" (panorama de 1 h), luego "Let's build GPT"; "Deep Dive into LLMs" como actualización 2025

### Hugging Face LLM Course
- **Institución o autor**: Hugging Face
- **URL**: https://huggingface.co/learn/llm-course — verificada 2026-12-04 (huggingface.co/course redirige aquí)
- **Tipo**: interactivo (tutorial en línea con código)
- **Cubre**: Transformers/Datasets/Tokenizers/Accelerate, fine-tuning, 12 capítulos; capítulos 10–12 nuevos: fine-tuning de LLMs, curación de datasets y modelos de razonamiento
- **Prerrequisitos**: Python sólido; recomienda un curso intro de deep learning previo
- **Acceso**: gratuito sin registro (cuenta solo si se quiere certificado, aún en desarrollo)
- **Licencia o términos** (con URL): Apache 2.0 — https://github.com/huggingface/llm-course/blob/main/LICENSE (repo oficial del curso)
- **Última edición o actualización**: activo en 2026; capítulos avanzados añadidos en 2025
- **Por qué cuenta**: es el sucesor del "NLP Course" de HF, uno de los tutoriales más usados del ecosistema; mantiene el ecosistema de librerías más adoptado para LLMs
- **Uso propuesto**: práctica + fuente para resúmenes (capítulos 1–4 perfectos como laboratorio)
- **Puntos de entrada**: Chapter 1 (pipelines y arquitectura) y Chapter 11 (fine-tuning de LLMs)

### Harvard CS50's Introduction to Artificial Intelligence with Python
- **Institución o autor**: Universidad de Harvard (David J. Malan y equipo)
- **URL**: https://cs50.harvard.edu/ai/ — verificada 2026-12-04
- **Tipo**: interactivo (OpenCourseWare: lecciones en video, notas y proyectos en Python)
- **Cubre**: búsqueda, conocimiento, incertidumbre, optimización, aprendizaje, redes neuronales, lenguaje y LLMs, con proyectos prácticos en Python
- **Prerrequisitos**: CS50x o al menos un año de experiencia en Python (según la página oficial)
- **Acceso**: gratuito sin registro (certificado de pago vía edX, fuera del dominio oficial)
- **Licencia o términos** (con URL): CC BY-NC-SA 4.0 — https://cs50.harvard.edu/ai/license/
- **Última edición o actualización**: página viva; edición académica 2025-26
- **Por qué cuenta**: el curso introductorio de IA más referenciado para programadores; proyectos autocorregibles (check50); Harvard
- **Uso propuesto**: práctica (proyectos) + fuente para resúmenes
- **Puntos de entrada**: proyectos de las semanas de "Knowledge" y "Language" (muy aptos para portar a ejercicios propios)

### UC Berkeley CS188: Introduction to Artificial Intelligence
- **Institución o autor**: UC Berkeley (Fall 2025: Emma Pierson y Peyrin Kao)
- **URL**: https://inst.eecs.berkeley.edu/~cs188/fa25/ — verificada 2026-12-04 (el hub antiguo ai.berkeley.edu está caído; ver sección de movimientos)
- **Tipo**: curso con video + proyecto (los históricos Pac-Man Projects 0–5)
- **Cubre**: búsqueda (A*, CSPs), juegos adversariales, MDPs, aprendizaje por refuerzo, redes probabilísticas y lógica, con proyectos en Python
- **Prerrequisitos**: programación (Python) y algo de probabilidad; nivel undergrad
- **Acceso**: gratuito sin registro (slides, videos, homework, discussions y proyectos públicos por semestre)
- **Licencia o términos** (con URL): no encontrado en la página del curso
- **Última edición o actualización**: Fall 2025 (sitio fa25)
- **Por qué cuenta**: los proyectos Pac-Man son un clásico mundial de enseñanza de IA (usados y adaptados en decenas de universidades); Berkeley
- **Uso propuesto**: práctica (proyectos) + fuente para resúmenes
- **Puntos de entrada**: Projects 1–3 (search, multi-agent, MDPs/RL)

### Speech and Language Processing (3.ª edición, borrador abierto)
- **Institución o autor**: Dan Jurafsky (Stanford) y James H. Martin (University of Colorado Boulder)
- **URL**: https://web.stanford.edu/~jurafsky/slp3/ — verificada 2026-12-04
- **Tipo**: libro abierto (borrador en PDF por capítulos + slides)
- **Cubre**: NLP clásico y moderno: clasificación, secuencia a secuencia, Transformers, LLMs preentrenados, masking, RLHF, uso responsable, etc.
- **Prerrequisitos**: base de probabilidad y algo de ML; para profundizar, no para empezar
- **Acceso**: gratuito sin registro
- **Licencia o términos** (con URL): sin licencia formal en la página; los autores indican: "Feel free to use the draft chapters and slides in your classes, print it out, whatever" (texto en la propia página del libro)
- **Última edición o actualización**: versión del 19 de agosto de 2026 (borradores previos: enero 2026, agosto 2025)
- **Por qué cuenta**: el libro de texto de referencia de NLP/LLMs; se cita en prácticamente todos los cursos del área
- **Uso propuesto**: profundizar + fuente para resúmenes
- **Puntos de entrada**: capítulos de Transformers, pretraining y RLHF para conectar con el resto de la ruta

### Stanford CS224N: Natural Language Processing with Deep Learning
- **Institución o autor**: Stanford (Winter 2026: Diyi Yang y Yejin Choi)
- **URL**: https://web.stanford.edu/class/cs224n/ — verificada 2026-12-04
- **Tipo**: curso con video (playlist pública en YouTube de ediciones recientes) + notas/slides y asignaciones
- **Cubre**: word vectors, Transformers, pretraining y post-training (SFT, RLHF, DPO), prompting y PEFT, agentes/RAG, evaluación, razonamiento en LLMs, tokenización/multilingüidad, interpretabilidad y ética; proyecto final: mini-GPT-2
- **Prerrequisitos**: Python, bases de ML y probabilidad (nivel grad)
- **Acceso**: gratuito sin registro (slides/assignments públicos; el sitio dice que el staff está "happy for anyone to use these resources")
- **Licencia o términos** (con URL): no hay licencia formal; texto de permiso informal en la página del curso
- **Última edición o actualización**: Winter 2026 (en curso); videos 2024 públicos
- **Por qué cuenta**: el curso de NLP/LLMs más prestigioso de Stanford, renovado a fondo; sus slides se usan como referencia en la industria
- **Uso propuesto**: fuente para resúmenes + profundizar
- **Puntos de entrada**: clases de Transformers, RLHF/post-training y evaluación

### Sebastián Raschka: repositorio "LLMs-from-scratch"
- **Institución o autor**: Sebastian Raschka (autor de "Build a Large Language Model (From Scratch)", Manning)
- **URL**: https://github.com/rasbt/LLMs-from-scratch — verificada 2026-12-04 (~110k estrellas)
- **Tipo**: interactivo (notebooks/código por capítulos con soluciones de ejercicios)
- **Cubre**: implementar en PyTorch un LLM tipo GPT paso a paso: tokenización, atención, pretraining, fine-tuning con instrucciones, y carga de pesos de GPT-2/Llama
- **Prerrequisitos**: Python y PyTorch básico
- **Acceso**: gratuito sin registro (el repo es libre; el libro de papel/Kindle es de pago)
- **Licencia o términos** (con URL): Apache 2.0 — https://github.com/rasbt/LLMs-from-scratch/blob/main/LICENSE.txt
- **Última edición o actualización**: repo activo en 2026 (sincronizado con el libro, 2024–2025)
- **Por qué cuenta**: uno de los repos de educación de ML más populares de GitHub; autor con libros de referencia (O'Reilly/Manning)
- **Uso propuesto**: práctica (construir un GPT real) + fuente para resúmenes
- **Puntos de entrada**: notebooks del capítulo de attention y del fine-tuning con instrucciones

### Prompt Engineering Guide (DAIR.AI)
- **Institución o autor**: DAIR.AI (Elvis Saravia)
- **URL**: https://www.promptingguide.ai/ — verificada 2026-12-04 (© 2026 en la página)
- **Tipo**: guía o documentación
- **Cubre**: técnicas de prompting (zero/few-shot, CoT, self-consistency, ToT, ReAct, RAG, meta-prompting), agentes, function calling, riesgos, guías por modelo, papers
- **Prerrequisitos**: ninguno técnico profundo; ideal tras un primer contacto con LLMs
- **Acceso**: gratuito sin registro
- **Licencia o términos** (con URL): MIT — https://github.com/dair-ai/prompt-engineering-guide/blob/main/LICENSE.md
- **Última edición o actualización**: mantenida (© 2026; secciones de agentes y context engineering nuevas)
- **Por qué cuenta**: la guía de prompting open source más citada; traducida a muchos idiomas; usada como material de referencia en cursos universitarios
- **Uso propuesto**: fuente para resúmenes + práctica (lecciones cortas)
- **Puntos de entrada**: "Techniques" (CoT, ReAct) y la sección de agentes

### Guía oficial de prompt engineering de OpenAI
- **Institución o autor**: OpenAI (documentación de la API)
- **URL**: https://developers.openai.com/api/docs/guides/prompt-engineering — verificada 2026-12-04 (platform.openai.com/docs/guides/prompt-engineering redirige aquí)
- **Tipo**: guía o documentación
- **Cubre**: estrategias y tácticas para prompting con los modelos OpenAI: roles, estructuración (Markdown/XML), few-shot, RAG y caching, tácticas para agentes y coding
- **Prerrequisitos**: básicos de API/programación
- **Acceso**: gratuito sin registro
- **Licencia o términos** (con URL): no declarada en la página (aplican los términos generales de OpenAI enlazados en su sitio)
- **Última edición o actualización**: documentación viva 2026 (incluye modelos y tácticas recientes)
- **Por qué cuenta**: fuente primaria del proveedor dominante; complementa cualquier lección de prompting con práctica oficial
- **Uso propuesto**: fuente para resúmenes + práctica
- **Puntos de entrada**: secciones de "structuring prompts" y "few-shot learning"

### Guía oficial de prompt engineering de Anthropic
- **Institución o autor**: Anthropic (documentación de Claude)
- **URL**: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview — verificada 2026-12-04 (docs.claude.com redirige aquí)
- **Tipo**: guía o documentación
- **Cubre**: técnicas documentadas: claridad y ejemplos, XML, role prompting, thinking (razonamiento extendido) y prompt chaining
- **Prerrequisitos**: básicos de API/programación
- **Acceso**: gratuito sin registro
- **Licencia o términos** (con URL): no declarada en la página (enlaza Usage Policy y términos legales de Anthropic)
- **Última edición o actualización**: documentación viva 2026
- **Por qué cuenta**: fuente primaria del proveedor; incluye además tutorial interactivo de prompt engineering en su repo oficial de cursos (https://github.com/anthropics/courses, CC BY-NC 4.0 — verificado en el LICENSE del repo)
- **Uso propuesto**: fuente para resúmenes + práctica
- **Puntos de entrada**: "Prompting best practices" y la técnica de prompt chaining

### OpenAI Cookbook
- **Institución o autor**: OpenAI (repo oficial)
- **URL**: https://github.com/openai/openai-cookbook — verificada 2026-12-04
- **Tipo**: guía o documentación + notebooks
- **Cubre**: recetas de código con la API: RAG, function calling, embeddings, evaluación, agentes, structured outputs
- **Prerrequisitos**: Python
- **Acceso**: gratuito sin registro
- **Licencia o términos** (con URL): MIT — https://github.com/openai/openai-cookbook/blob/main/LICENSE
- **Última edición o actualización**: activo (© 2025 en el LICENSE)
- **Por qué cuenta**: ejemplos oficiales, actualizados, directamente ejecutables; complemento práctico de las guías oficiales
- **Uso propuesto**: práctica
- **Puntos de entrada**: ejemplos de RAG y function calling

### Hugging Face Agents Course
- **Institución o autor**: Hugging Face (+ colaboradores)
- **URL**: https://huggingface.co/learn/agents-course/en/unit0/introduction — verificada 2026-12-04
- **Tipo**: interactivo (unidades con quizzes, assignments y certificación)
- **Cubre**: fundamentos de agentes (tools, ciclo thought/action/observation), frameworks (smolagents, LangGraph, LlamaIndex), casos de uso, benchmark final y unidades bonus (function calling, evaluación/observabilidad)
- **Prerrequisitos**: Python básico y LLMs básicos; cuenta gratuita de HF
- **Acceso**: gratuito con registro (certificación gratuita)
- **Licencia o términos** (con URL): Apache 2.0 — https://github.com/huggingface/agents-course/blob/main/LICENSE
- **Última edición o actualización**: 2025–2026 ("living project")
- **Por qué cuenta**: el curso gratuito de agentes más adoptado; proyecto práctico con leaderboard
- **Uso propuesto**: práctica + fuente para resúmenes
- **Puntos de entrada**: Unit 1 (Agent Fundamentals) y final assignment

### UC Berkeley: LLM Agents MOOC (CS294/194-196)
- **Institución o autor**: UC Berkeley (Dawn Song; co-instructores invitados de Google DeepMind y Meta FAIR)
- **URL**: https://llmagents-learning.org/sp25 — verificada 2026-12-04 (la raíz redirige aquí; la edición intro fue f24)
- **Tipo**: curso con video (MOOC) — "Advanced Large Language Model Agents", Spring 2025
- **Cubre**: razonamiento (inference-time scaling, post-training), planificación y tool use, generación/verificación de código, LLMs para matemática, multimodal y agentes autónomos, seguridad de agentes
- **Prerrequisitos**: base de ML/LLMs (es la edición avanzada; la intro es f24)
- **Acceso**: gratuito con registro opcional (certificación gratuita en cinco niveles vía quizzes/labs)
- **Licencia o términos** (con URL): no encontrado en la página (videos en YouTube; lecturas en arXiv)
- **Última edición o actualización**: Spring 2025 (f25 no existe; el sitio enlaza sp25 como vigente)
- **Por qué cuenta**: el MOOC universitario de agentes más completo; Berkeley; charlas de laboratorios líderes
- **Uso propuesto**: profundizar + fuente para resúmenes
- **Puntos de entrada**: módulos de reasoning y agentic workflows

### Stanford CS336: Language Modeling from Scratch
- **Institución o autor**: Stanford (Tatsunori Hashimoto y Percy Liang)
- **URL**: http://cs336.stanford.edu/ — verificada 2026-12-04 (stanford-cs336.github.io redirige aquí)
- **Tipo**: curso con video (playlist pública de YouTube) + notas PDF + 5 asignaciones con repos públicos
- **Cubre**: construir un LLM de principio a fin: tokenización, arquitectura, training/optimización, GPUs/kernels (Triton, FlashAttention2), paralelismo, scaling laws, datos de Common Crawl, evaluación y post-training (SFT, RLHF/RLVR)
- **Prerrequisitos**: Python/PyTorch sólido, sistemas; nivel grad avanzado
- **Acceso**: gratuito sin registro
- **Licencia o términos** (con URL): los repos de asignaciones incluyen licencia permisiva de Stanford ("Permission is hereby granted, free of charge…") — https://github.com/stanford-cs336/assignment1-basics/blob/main/LICENSE ; la web del curso no declara licencia para slides/videos
- **Última edición o actualización**: Spring 2025-26 (asignaciones actualizadas a spring2026)
- **Por qué cuenta**: el curso nuevo (creado en 2024-25) más riguroso sobre cómo se construye un LLM de verdad; Stanford, profesores de máximo nivel; todo el material es público
- **Uso propuesto**: profundizar + práctica (asignaciones)
- **Puntos de entrada**: Assignment 1 (Basics: tokenizer + transformer) y las clases de scaling laws

### Microsoft "Generative AI for Beginners"
- **Institución o autor**: Microsoft (Azure/Cloud Advocates)
- **URL**: https://github.com/microsoft/generative-ai-for-beginners — verificada 2026-12-04 (21 lecciones)
- **Tipo**: interactivo (lecciones texto + video + código)
- **Cubre**: fundamentos de GenAI y construcción de aplicaciones: prompting, RAG, function calling, agentes, seguridad, etc. (21 lecciones)
- **Prerrequisitos**: Python o JavaScript básico
- **Acceso**: gratuito sin registro
- **Licencia o términos** (con URL): MIT — https://github.com/microsoft/generative-ai-for-beginners/blob/main/LICENSE
- **Última edición o actualización**: activo (incluye traducción al español entre las 50+ lenguas mantenidas)
- **Por qué cuenta**: recurso masivamente usado (decenas de miles de estrellas), oficial de Microsoft, con versión en español útil para ML-ING
- **Uso propuesto**: práctica + fuente para resúmenes (los resúmenes en español pueden apoyarse en su traducción)
- **Puntos de entrada**: lecciones de prompting fundamentals y RAG

### Microsoft "AI Agents for Beginners"
- **Institución o autor**: Microsoft
- **URL**: https://github.com/microsoft/ai-agents-for-beginners — verificada 2026-12-04
- **Tipo**: interactivo (lecciones texto + video + ejemplos de código)
- **Cubre**: qué es un agente, frameworks agénticos (Azure AI Agent Service, Semantic Kernel, AutoGen), tool use, RAG agéntico, planificación, agentes confiables y diseño de sistemas multiagente
- **Prerrequisitos**: recomendado pasar antes por Generative AI for Beginners
- **Acceso**: gratuito sin registro
- **Licencia o términos** (con URL): MIT — https://github.com/microsoft/ai-agents-for-beginners/blob/main/LICENSE
- **Última edición o actualización**: activo (2025–2026)
- **Por qué cuenta**: de las guías introductorias de agentes más completas y mantenidas; oficial de Microsoft
- **Uso propuesto**: práctica + fuente para resúmenes
- **Puntos de entrada**: lecciones de "Introduction to AI Agents" y "Agentic Frameworks"

### DeepLearning.AI: "ChatGPT Prompt Engineering for Developers"
- **Institución o autor**: DeepLearning.AI + OpenAI (Isa Fulford y Andrew Ng)
- **URL**: https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/ — verificada 2026-12-04
- **Tipo**: curso con video + notebooks (1 h 40 min)
- **Cubre**: dos principios del prompting efectivo, iteración, tareas típicas (resumir, inferir, transformar, expandir) y un chatbot con la API
- **Prerrequisitos**: Python básico
- **Acceso**: gratuito (en beta; el "accomplishment" graded requiere PRO de pago)
- **Licencia o términos** (con URL): no encontrado (términos del sitio DeepLearning.AI)
- **Última edición o actualización**: corto clásico (2023), sigue publicado en 2026
- **Por qué cuenta**: el short course más popular de DeepLearning.AI; puerta de entrada estándar al prompting para programadores
- **Uso propuesto**: práctica (lab rápido) — contenido breve, ideal como "lección 0" de prompting
- **Puntos de entrada**: notebooks de "Iterative" y "Inferring"

### Elements of AI (y Building AI)
- **Institución o autor**: Universidad de Helsinki + MinnaLearn
- **URL**: https://www.elementsofai.com/ (versión en español: https://www.elementsofai.com/es/) — verificadas 2026-12-04; Building AI en https://buildingai.elementsofai.com/ — no verificada (sitio JavaScript que no renderiza en la verificación)
- **Tipo**: interactivo (cursos MOOC con ejercicios)
- **Cubre**: Introduction to AI (conceptos, posibilidades e impacto, sin matemática) y Building AI (algoritmos reales; recomienda Python básico)
- **Prerrequisitos**: ninguno para Introduction; Python básico para Building AI
- **Acceso**: gratuito con registro; certificado gratuito para Introduction (el certificado de Building AI es de pago según la FAQ oficial)
- **Licencia o términos** (con URL): no encontrado (la FAQ incluye la pregunta "How is the content licensed?" pero la respuesta no es accesible en el HTML verificado)
- **Última edición o actualización**: curso vivo desde 2018; +1.8M estudiantes
- **Por qué cuenta**: el MOOC introductorio en español de universidad de mayor renombre (regalo de Finlandia a la UE en las lenguas oficiales); ideal para las capas no técnicas de ML-ING
- **Uso propuesto**: fuente para resúmenes en español (Introduction); Building AI como práctica suave
- **Puntos de entrada**: capítulos 1–3 de Introduction to AI para resúmenes en español

### Stanford CS25: Transformers United
- **Institución o autor**: Stanford (seminario; V6 2026: Steven Feng, Karan Singh, Michael C. Frank, Christopher Manning)
- **URL**: https://web.stanford.edu/class/cs25/ — verificada 2026-12-04
- **Tipo**: curso con video (charlas invitadas, millones de vistas en YouTube)
- **Cubre**: frontera de Transformers/LLMs: state space models vs. Transformers, entrenamiento a ultraescala, agentes para ciencia/medicina, multimodalidad, inferencia en producción
- **Prerrequisitos**: base de LLMs (es un seminario de investigación)
- **Acceso**: gratuito sin registro (grabaciones y slides públicos; se puede auditar por Zoom)
- **Licencia o términos** (con URL): no encontrado (© Stanford University 2026)
- **Última edición o actualización**: V6, primavera 2026
- **Por qué cuenta**: la serie de seminarios sobre Transformers más citada; speakers de laboratorios líderes
- **Uso propuesto**: profundizar (charlas seleccionadas por tema)
- **Puntos de entrada**: elegir charlas por tema de la lista de la edición actual

### The Annotated Transformer
- **Institución o autor**: Harvard NLP (versión 2022: Austin Huang, Suraj Subramanian, Jonathan Sum, Khalid Almubarak, Stella Biderman; original 2018: Sasha Rush)
- **URL**: https://nlp.seas.harvard.edu/annotated-transformer/ — verificada 2026-12-04
- **Tipo**: interactivo (paper anotado, línea a línea, ejecutable como notebook/Colab)
- **Cubre**: implementación completa del paper "Attention Is All You Need" con comentarios
- **Prerrequisitos**: PyTorch y bases de deep learning
- **Acceso**: gratuito sin registro
- **Licencia o términos** (con URL): MIT — https://github.com/harvardnlp/annotated-transformer/blob/master/LICENSE (verificado en el repo oficial; la web no declara licencia)
- **Última edición o actualización**: v2022 (sigue vigente como referencia estándar)
- **Por qué cuenta**: la explicación de referencia del Transformer; material clásico de Harvard NLP
- **Uso propuesto**: profundizar + práctica (ejecutar el notebook)
- **Puntos de entrada**: secciones de attention y del decoder

### Chip Huyen: artículo "Agents"
- **Institución o autor**: Chip Huyen (autora de "AI Engineering" y "Designing Machine Learning Systems")
- **URL**: https://huyenchip.com/2025/01/07/agents.html — verificada 2026-12-04
- **Tipo**: guía o documentación (artículo técnico largo)
- **Cubre**: qué es un agente (herramientas, planificación, entorno), function calling, patrones ReAct/Reflexion, fallos y evaluación de agentes
- **Prerrequisitos**: conocimiento básico de LLMs
- **Acceso**: gratuito sin registro (libro de origen "AI Engineering", 2025, es de pago)
- **Licencia o términos** (con URL): no encontrado (sin aviso de licencia en la página)
- **Última edición o actualización**: enero de 2025
- **Por qué cuenta**: el artículo de referencia en inglés sobre arquitectura de agentes; adaptación del capítulo del libro "AI Engineering" (2025), uno de los libros técnicos más leídos del año
- **Uso propuesto**: fuente para resúmenes
- **Puntos de entrada**: secciones de tools y planning

### The Little Book of Deep Learning
- **Institución o autor**: François Fleuret (Universidad de Ginebra)
- **URL**: https://fleuret.org/lbdl/ — verificada 2026-12-04
- **Tipo**: libro abierto (PDF)
- **Cubre**: fundamentos de deep learning: entrenamiento, convoluciones, Transformers y atención, RLHF, métodos de bajo recurso (prompting, cuantización, LoRA)
- **Prerrequisitos**: matemática universitaria (álgebra lineal, probabilidad)
- **Acceso**: gratuito sin registro (PDF para móvil y A5)
- **Licencia o términos** (con URL): licencia Creative Commons no comercial, declarada en la propia página (la variante exacta no se especifica: "distributed under a non-commercial Creative Commons license")
- **Última edición o actualización**: v1.3, 12 de mayo de 2026 (+1 millón de descargas)
- **Por qué cuenta**: referencia de bolsillo muy citada por docentes; conciso y riguroso
- **Uso propuesto**: profundizar + fuente para resúmenes
- **Puntos de entrada**: capítulos de Transformers y de low-resource methods

### Spinning Up in Deep RL
- **Institución o autor**: OpenAI (originales de Joshua Achiam y equipo)
- **URL**: https://spinningup.openai.com/en/latest/ — verificada 2026-12-04
- **Tipo**: interactivo (docs + librería de código)
- **Cubre**: teoría de RL (spinning up), taxonomía de algoritmos, derivaciones de policy gradient, implementaciones de VPG/TRPO/PPO/DDPG/TD3/SAC, ejercicios y "Key Papers"
- **Prerrequisitos**: Python, bases de ML y cálculo
- **Acceso**: gratuito sin registro
- **Licencia o términos** (con URL): MIT (repo) — https://github.com/openai/spinningup/blob/master/LICENSE ; la web no declara licencia explícita
- **Última edición o actualización**: estable desde 2018–2021; sigue siendo la referencia práctica estándar
- **Por qué cuenta**: el material didáctico de deep RL más citado para pasar de teoría a código
- **Uso propuesto**: práctica + profundizar
- **Puntos de entrada**: "Kinds of RL Algorithms" y la parte de derivaciones de policy optimization

### Reinforcement Learning: An Introduction (Sutton y Barto, 2.ª edición)
- **Institución o autor**: Richard S. Sutton y Andrew G. Barto (University of Alberta); MIT Press
- **URL**: http://incompleteideas.net/book/the-book-2nd.html — verificada 2026-12-04 vía curl (el sitio usa TLS autofirmado y algunos lectores dan error de certificado)
- **Tipo**: libro abierto (PDF completo gratuito de la 2.ª edición + slides)
- **Cubre**: RL completo: MDPs, TD learning, Q-learning, policy gradient, hasta la frontera del campo; base conceptual de todo el área
- **Prerrequisitos**: matemática de grado; no requiere deep learning
- **Acceso**: gratuito sin registro (PDF completo; también a la venta en Amazon)
- **Licencia o términos** (con URL): no encontrado en la página (no declara licencia ni términos de redistribución; el libro es © MIT Press 2018)
- **Última edición o actualización**: 2.ª edición, MIT Press, 2018 (página sin cambios sustanciales desde 2020)
- **Por qué cuenta**: el libro canónico del área (los autores recibieron el Turing Award 2024); citado por CS234, CS285 y todos los cursos de RL
- **Uso propuesto**: profundizar
- **Puntos de entrada**: capítulos 1–6 (tabular) y el capítulo 13 (policy gradient)

### UC Berkeley CS285: Deep Reinforcement Learning
- **Institución o autor**: UC Berkeley (Sergey Levine; CS185/285)
- **URL**: https://rail.eecs.berkeley.edu/deeprlcourse/ — verificada 2026-12-04
- **Tipo**: curso con video (playlist pública de YouTube de Spring 2026) + slides (25 clases) + homeworks
- **Cubre**: behavioral cloning, policy gradients, Q-learning y valor, RL offline, RLHF/LLM RL, exploración, model-based RL
- **Prerrequisitos**: RL básico, optimización numérica y ML (según el syllabus histórico)
- **Acceso**: gratuito sin registro
- **Licencia o términos** (con URL): no encontrado
- **Última edición o actualización**: Spring 2026 (grabaciones públicas); antes CS 294-112
- **Por qué cuenta**: el curso de deep RL de referencia mundial; Levine es una de las máximas autoridades
- **Uso propuesto**: profundizar + fuente para resúmenes
- **Puntos de entrada**: clases de policy gradients y de RLHF/LLM RL

### Stanford CS234: Reinforcement Learning
- **Institución o autor**: Stanford (Emma Brunskill)
- **URL**: https://web.stanford.edu/class/cs234/ — verificada 2026-12-04
- **Tipo**: curso con video (materiales de clases: videos y slides públicos) + assignments
- **Cubre**: MDPs, Q-learning con aproximación de funciones, policy search, RL offline, imitation learning, RLHF, bandits, MCTS
- **Prerrequisitos**: probabilidad y ML básico; menos intensivo en sistemas que CS285
- **Acceso**: gratuito sin registro (materials page pública)
- **Licencia o términos** (con URL): no encontrado
- **Última edición o actualización**: Winter 2026
- **Por qué cuenta**: el curso de RL conceptualmente más completo de Stanford; referencia en RLHF y RL aplicado
- **Uso propuesto**: fuente para resúmenes + profundizar
- **Puntos de entrada**: clases de RLHF y de offline RL

### David Silver: curso de Reinforcement Learning (UCL / DeepMind)
- **Institución o autor**: David Silver (DeepMind / UCL), COMPM050/COMPGI13, Advanced Topics 2015
- **URL**: https://www.davidsilver.uk/teaching/ — verificada 2026-12-04 (davidsilver.uk/teaching redirige a davidstarsilver.wordpress.com/teaching/)
- **Tipo**: curso con video (10 clases en YouTube) + slides PDF + asignación "Easy21"
- **Cubre**: RL clásico completo: MDPs, programación dinámica, model-free prediction/control, aproximación de valor, policy gradient, exploración, case study con juegos
- **Prerrequisitos**: base de ML y probabilidad
- **Acceso**: gratuito sin registro
- **Licencia o términos** (con URL): CC BY-NC 4.0 — declarado al pie de la página de teaching (con exclusiones de terceros)
- **Última edición o actualización**: 2015 (clásico; no actualizado)
- **Por qué cuenta**: el curso que formó a una generación de investigadores de RL (DeepMind, AlphaGo); Silver es coautor del Turing Award 2024
- **Uso propuesto**: profundizar (teoría clásica antes de deep RL)
- **Puntos de entrada**: clases 1–3 (introducción, MDPs, DP)

### CMU 11-711: Advanced Natural Language Processing
- **Institución o autor**: Carnegie Mellon (Fall 2025: Sean Welleck; diseño original de Graham Neubig)
- **URL**: https://cmu-l3.github.io/anlp-fall2025/ — verificada 2026-12-04 (la web histórica phontron.com/class/anlp-fall2025 redirige por JavaScript; edición Fall 2024 con playlist pública de YouTube en phontron.com)
- **Tipo**: curso con video (ediciones con videos públicos; Fall 2025 indica grabación publicada) + assignments y proyecto
- **Cubre**: modelado autorregresivo, Transformers, pretraining, in-context learning, fine-tuning y destilación, decoding, RAG, multimodal, evaluación, RLHF, agentes, scaling, MoE, diffusion LMs; proyecto: reimplementar un paper
- **Prerrequisitos**: NLP/ML previo; nivel PhD/grad avanzado
- **Acceso**: gratuito sin registro
- **Licencia o términos** (con URL): no encontrado
- **Última edición o actualización**: Fall 2025
- **Por qué cuenta**: el curso avanzado de NLP/LLMs más riguroso de CMU; su playlist de Fall 2024 es muy usada como material de estudio
- **Uso propuesto**: profundizar
- **Puntos de entrada**: clases de pretraining y evaluation (Fall 2024 playlist)

### CMU 11-766: Large Language Model Applications (antes 11-667)
- **Institución o autor**: Carnegie Mellon (Spring 2026: Fernando Diaz y Daphne Ippolito; ediciones previas como 11-667 con Graham Neubig: Fall 2023, Fall 2024, Fall 2025)
- **URL**: https://cmu-llms.org/ — verificada 2026-12-04
- **Tipo**: curso (página oficial con programas por edición)
- **Cubre**: aplicación de LLMs a problemas prácticos y de investigación (la edición Spring 2026 añade "Language Models beyond Natural Language")
- **Prerrequisitos**: base de ML/NLP
- **Acceso**: gratuito sin registro (programa público; la página no anuncia videos ni MOOC)
- **Licencia o términos** (con URL): no encontrado
- **Última edición o actualización**: Spring 2026 (bajo el nuevo número 11-766)
- **Por qué cuenta**: curso pionero universitario específicamente sobre LLMs (11-667 fue referencia desde 2023); documentar el renumerado evita enlaces rotos en ML-ING
- **Uso propuesto**: profundizar (usar las listas de lecturas de ediciones pasadas)
- **Puntos de entrada**: syllabus de Fall 2024/Fall 2025 accesible desde cmu-llms.org

### Stanford CS224U: Natural Language Understanding
- **Institución o autor**: Stanford (Christopher Potts)
- **URL**: https://web.stanford.edu/class/cs224u/ — verificada 2026-12-04
- **Tipo**: interactivo (materiales en GitHub: notebooks + asignaciones)
- **Cubre**: análisis de sentimiento (SST/DynaSent), representaciones contextuales (BERT/GPT), RAG e in-context learning, evaluación adversarial, interpretabilidad (LIME, probing, circuits)
- **Prerrequisitos**: CS224N o equivalente
- **Acceso**: gratuito sin registro
- **Licencia o términos** (con URL): no encontrado (materiales en GitHub; se aplican Stanford Terms of Use)
- **Última edición o actualización**: Spring 2023 (última edición pública; sin oferta posterior publicada)
- **Por qué cuenta**: complemento de CS224N centrado en "entender" y evaluar modelos; notebooks prácticos de altísima calidad
- **Uso propuesto**: profundizar (notebooks de evaluación e interpretabilidad)
- **Puntos de entrada**: notebooks de contextual word representations y RAG

### Princeton COS 597G: Understanding Large Language Models
- **Institución o autor**: Universidad de Princeton (Danqi Chen; TA Alexander Wettig)
- **URL**: https://www.cs.princeton.edu/courses/archive/fall22/cos597G/ — verificada 2026-12-04 (el sitio princeton-nlp.github.io/cos597G devuelve 404)
- **Tipo**: notas de clase / seminario (schedule con papers, slides y pre-lecturas por semana)
- **Cubre**: fundamento y frontera de LLMs (BERT/GPT/T5), fine-tuning y prompting, eficiencia, sistemas, memorización, ética — formato lectura+discusión
- **Prerrequisitos**: NLP/ML avanzado; es un seminario de grad
- **Acceso**: gratuito sin registro
- **Licencia o términos** (con URL): no encontrado
- **Última edición o actualización**: Fall 2022 (la edición verificada más reciente)
- **Por qué cuenta**: la lista de lecturas curada por Danqi Chen sigue siendo una de las mejores guías para estudiar LLMs en profundidad
- **Uso propuesto**: profundizar (usar el schedule como plan de lectura)
- **Puntos de entrada**: semanas de scaling y de emergent abilities

### DeepLearning.AI: "Generative AI for Everyone"
- **Institución o autor**: DeepLearning.AI (Andrew Ng)
- **URL**: https://www.deeplearning.ai/courses/generative-ai-for-everyone/ — verificada 2026-12-04
- **Tipo**: curso con video (~5 h)
- **Cubre**: qué es la GenAI, cómo proyectos de GenAI funcionan (incl. más allá del prompting), impacto en negocio y sociedad
- **Prerrequisitos**: ninguno (no técnico)
- **Acceso**: gratuito con registro (contenido gratuito; certificado y evaluaciones de pago con PRO)
- **Licencia o términos** (con URL): no encontrado (términos del sitio)
- **Última edición o actualización**: 2023; sigue publicado en 2026
- **Por qué cuenta**: el curso de alfabetización en GenAI más popular; útil como capa no técnica de ML-ING
- **Uso propuesto**: fuente para resúmenes (módulo de impacto y ética)
- **Puntos de entrada**: Week 2 (ciclo de vida de un proyecto GenAI)

### MIT 6.034 Artificial Intelligence (OpenCourseWare) — clásico, antiguo
- **Institución o autor**: MIT (Patrick Henry Winston)
- **URL**: https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/ — verificada 2026-12-04
- **Tipo**: curso con video (30 lecciones + mega-recitations, asignaciones y exámenes)
- **Cubre**: IA clásica simbólica: búsqueda, representación del conocimiento, aprendizaje, redes, razonamiento; la "bullseye" de Winston
- **Prerrequisitos**: base de CS
- **Acceso**: gratuito sin registro
- **Licencia o términos** (con URL): CC BY-NC-SA 4.0 — https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/ (licencia declarada en la página)
- **Última edición o actualización**: Fall 2010 — **curso antiguo**: no refleja el estado del arte posterior a deep learning; es un curso histórico, no se imparte desde entonces
- **Por qué cuenta**: monumental en la historia de la IA y las habilidades de enseñanza de Winston; aún útil para IA simbólica clásica
- **Uso propuesto**: profundizar (solo los módulos de búsqueda y razonamiento simbólico; no como eje de la ruta)
- **Puntos de entrada**: lecciones 1–6 (introducción y búsqueda)

### Hugging Face Deep RL Course
- **Institución o autor**: Hugging Face (+ autores externos)
- **URL**: https://huggingface.co/learn/deep-rl-course/unit0/introduction — verificada 2026-12-04
- **Tipo**: interactivo (unidades con ejercicios y certificación gratuita)
- **Cubre**: deep RL desde cero con Stable Baselines3, CleanRL, Sample Factory; entornos de práctica (VizDoom, Space Invaders, PyBullet)
- **Prerrequisitos**: Python; recomendado un intro de RL en paralelo
- **Acceso**: gratuito con registro (certificación gratuita)
- **Licencia o términos** (con URL): Apache 2.0 — https://github.com/huggingface/deep-rl-class (repo oficial del curso; el nombre del repo difiere de la URL del curso)
- **Última edición o actualización**: 2023; unidad 7 con mantenimiento discontinuado según aviso en la propia página
- **Por qué cuenta**: la introducción práctica a deep RL más accesible para programadores
- **Uso propuesto**: práctica
- **Puntos de entrada**: unidades de PPO y DQN

### Stanford CS182: Ethics, Public Policy, and Technological Change
- **Institución o autor**: Stanford (docentes históricos del curso: Rob Reich, Mehran Sahami y Jeremy Weinstein, según la ficha oficial de Stanford Law School; cross-listed en 5 departamentos)
- **URL**: https://web.stanford.edu/class/cs182/ — verificada 2026-12-04 (sitio con frames; Winter 2025-26 activo según su página de announcements)
- **Tipo**: notas de clase (readings, slides, assignments en el sitio oficial)
- **Cubre**: ética y política pública de la tecnología: sesgo algorítmico, privacidad, trabajo, desinformación, regulación de la IA
- **Prerrequisitos**: ninguno específico
- **Acceso**: gratuito sin registro (materiales públicos en el sitio)
- **Licencia o términos** (con URL): no encontrado
- **Última edición o actualización**: Winter 2025-26
- **Por qué cuenta**: el curso de ética de IA más consolidado de Stanford, enseñado en conjunto desde CS, filosofía y política pública
- **Uso propuesto**: fuente para resúmenes (módulo de IA responsable)
- **Puntos de entrada**: readings sobre sesgo y regulación de la lista oficial

### Ethics of AI (Universidad de Helsinki)
- **Institución o autor**: Universidad de Helsinki (plataforma mooc.fi)
- **URL**: https://ethics-of-ai.mooc.fi/ — verificada 2026-12-04
- **Tipo**: interactivo (MOOC con 7 capítulos y ejercicios)
- **Cubre**: no maleficencia, accountability, transparencia, derechos humanos, fairness y práctica de la ética de IA
- **Prerrequisitos**: ninguno
- **Acceso**: gratuito con registro
- **Licencia o términos** (con URL): no encontrado (el enlace "Contributors & Licensing" devuelve 404 en la verificación)
- **Última edición o actualización**: curso vivo desde 2018-19
- **Por qué cuenta**: curso gratuito de ética de IA de universidad pública europea, en la misma plataforma que Elements of AI (que sí tiene versión en español)
- **Uso propuesto**: fuente para resúmenes (módulo de IA responsable)
- **Puntos de entrada**: capítulos 2 (non-maleficence) y 6 (fairness)

### Stanford HAI: AI Index Report
- **Institución o autor**: Stanford Institute for Human-Centered AI (HAI)
- **URL**: https://aiindex.stanford.edu/report/ — verificada 2026-12-04 (redirige a https://hai.stanford.edu/ai-index)
- **Tipo**: guía o documentación (informe anual)
- **Cubre**: datos globales sobre I+D, rendimiento técnico, economía, educación, política y opinión pública en IA
- **Prerrequisitos**: ninguno
- **Acceso**: gratuito sin registro (descarga del informe desde la página oficial)
- **Licencia o términos** (con URL): © Stanford University; se aplican los Stanford Terms of Use enlazados en el pie del sitio (https://stanford.edu/site/terms)
- **Última edición o actualización**: edición 2026 publicada (archivo 2017–2025 disponible)
- **Por qué cuenta**: la fuente de datos anual más citada sobre el estado de la IA (comité directivo con Jack Clark de Anthropic; citado por NYT/Bloomberg/gobiernos)
- **Uso propuesto**: fuente para resúmenes (datos para el módulo de IA responsable y contexto)
- **Puntos de entrada**: capítulos de "Technical performance" y "Economy" del informe vigente

### Natural Language Processing with Transformers (libro, Hugging Face/O'Reilly)
- **Institución o autor**: Lewis Tunstall, Leandro von Werra, Thomas Wolf (Hugging Face); O'Reilly Media
- **URL**: https://www.oreilly.com/library/view/natural-language-processing/9781098136789/ — no verificada (el sitio de O'Reilly devuelve 403 a la verificación); la vía gratuita y abierta sí está verificada: https://huggingface.co/learn/llm-course
- **Tipo**: libro de pago (con derivado gratuito)
- **Cubre**: Transformers y tareas de NLP con la librería HF; el LLM Course de HF se construyó a partir de este material
- **Prerrequisitos**: Python y deep learning básico
- **Acceso**: libro de pago; el LLM Course de HF cubre el mismo ecosistema gratis
- **Licencia o términos** (con URL): no encontrado para el libro (© O'Reilly); el curso derivado es Apache 2.0
- **Última edición o actualización**: edición revisada (2022) — no confirmado con fuente primaria accesible
- **Por qué cuenta**: los autores son miembros del equipo central de HF; referencia habitual en cursos industriales
- **Uso propuesto**: profundizar (opcional; la ruta puede usar el LLM Course gratuito como sustituto)
- **Puntos de entrada**: — (para la ruta piloto basta el LLM Course)

## Recursos nuevos (2023–2026)

Cursos y recursos creados o renovados en la era LLM. Mismos campos que la sección anterior.

### Hugging Face MCP Course
- **Institución o autor**: Hugging Face, en colaboración con Anthropic
- **URL**: https://huggingface.co/learn/mcp-course/unit0/introduction — verificada 2026-12-04 (existe, aunque no aparece en la portada de huggingface.co/learn)
- **Tipo**: interactivo (unidades + certificación)
- **Cubre**: Model Context Protocol: arquitectura y conceptos, SDKs, caso de uso end-to-end y despliegue
- **Prerrequisitos**: Python y noción de agentes
- **Acceso**: gratuito con registro
- **Licencia o términos** (con URL): Apache 2.0 — https://github.com/huggingface/mcp-course/blob/main/LICENSE
- **Última edición o actualización**: 2025 (curso nuevo)
- **Por qué cuenta**: primer curso universitario/plataforma sobre el protocolo abierto MCP más citado; coproducido con Anthropic
- **Uso propuesto**: práctica + fuente para resúmenes (módulo de agentes)
- **Puntos de entrada**: Unit 1 (fundamentos MCP)

### Hugging Face "a smol course"
- **Institución o autor**: Hugging Face (community)
- **URL**: https://huggingface.co/learn/smol-course/en/unit0/1 — verificada 2026-12-04
- **Tipo**: interactivo (unidades + certificación gratuita)
- **Cubre**: fine-tuning de LLMs pequeños: instruction tuning, evaluación, alignment de preferencias (DPO), VLMs, RL, datos sintéticos; práctica con TRL
- **Prerrequisitos**: Python, PyTorch básico y noción de transformers
- **Acceso**: gratuito con registro
- **Licencia o términos** (con URL): Apache 2.0 — https://github.com/huggingface/smol-course/blob/main/LICENSE
- **Última edición o actualización**: 2025 (unidades por fases)
- **Por qué cuenta**: el único curso abierto centrado en modelos pequeños (SLM) y fine-tuning ligero, tema muy relevante para 2025-26
- **Uso propuesto**: práctica (fine-tuning práctico)
- **Puntos de entrada**: Unit 1 (instruction tuning)

### Hugging Face Context Course
- **Institución o autor**: Hugging Face (org "Context Course")
- **URL**: https://huggingface.co/learn/context-course/unit0/introduction — verificada 2026-12-04
- **Tipo**: interactivo (unidades + certificados)
- **Cubre**: context engineering para agentes de código: skills, MCP, plugins, sub-agentes, hooks y un mini loop agéntico ("nano harness")
- **Prerrequisitos**: Python/CLI básico; cuenta gratuita
- **Acceso**: gratuito con registro (algunas prácticas requieren plan de pago de un proveedor externo o API key)
- **Licencia o términos** (con URL): no encontrado en la página del curso
- **Última edición o actualización**: 2026 (nuevo)
- **Por qué cuenta**: primer curso abierto dedicado a "context engineering", la disciplina emergente de 2025-26
- **Uso propuesto**: práctica (módulo avanzado de agentes)
- **Puntos de entrada**: Unit 1 (agent skills)

### Hugging Face Audio Course
- **Institución o autor**: Hugging Face
- **URL**: https://huggingface.co/learn/audio-course/chapter0/introduction — verificada 2026-12-04
- **Tipo**: interactivo
- **Cubre**: audio data, speech recognition, clasificación de audio, TTS y aplicaciones reales
- **Prerrequisitos**: Python y base del LLM Course
- **Acceso**: gratuito con registro (certificación; "100% free, public and open-source" según la página)
- **Licencia o términos** (con URL): Apache 2.0 — https://github.com/huggingface/audio-transformers-course (repo oficial del curso)
- **Última edición o actualización**: 2023-2024
- **Por qué cuenta**: única introducción abierta estructurada a audio con Transformers
- **Uso propuesto**: práctica (módulo opcional de audio/multimodal)
- **Puntos de entrada**: unidad de audio transformer architectures

### Hugging Face Community Computer Vision Course
- **Institución o autor**: Hugging Face (community; Johannes Kolbe y colaboradores)
- **URL**: https://huggingface.co/learn/computer-vision-course — verificada 2026-12-04
- **Tipo**: interactivo (13 unidades)
- **Cubre**: CNNs, ViTs, modelos multimodales, generativos, video, 3D, optimización y ética/sesgos en visión
- **Prerrequisitos**: Python
- **Acceso**: gratuito con registro (sin certificación por ahora, según la página)
- **Licencia o términos** (con URL): MIT — https://github.com/huggingface/computer-vision-course/blob/main/LICENSE
- **Última edición o actualización**: 2024-2025
- **Por qué cuenta**: curso abierto completo de visión por computador moderno con capa de ética
- **Uso propuesto**: práctica (módulo opcional de visión)
- **Puntos de entrada**: unidades de ViT y multimodal

### Anthropic Academy (Claude Academy)
- **Institución o autor**: Anthropic
- **URL**: https://academy.claude.com/ — verificada 2026-12-04 (anthropic.com/learn redirige aquí)
- **Tipo**: taller o bootcamp (cursos cortos con quizzes)
- **Cubre**: "AI Fluency: Framework and foundations" (~4 h, marco 4D), "AI capabilities and limitations" (~3.5 h), "Building effective human-agent teams" (beta); además repo educativo https://github.com/anthropics/courses (tutoriales de API, prompting, tool use)
- **Prerrequisitos**: ninguno para los de fluidez; Python para los del repo
- **Acceso**: gratuito con registro
- **Licencia o términos** (con URL): el repo de cursos: CC BY-NC 4.0 — https://github.com/anthropics/courses/blob/master/LICENSE ; la plataforma no declara licencia (enlaza Usage Policy)
- **Última edición o actualización**: 2025-2026
- **Por qué cuenta**: fuente primaria de Anthropic, proveedor líder; los cursos de limitaciones y capacidades de LLMs son material excelente para el módulo de fundamentos
- **Uso propuesto**: fuente para resúmenes + práctica
- **Puntos de entrada**: "AI capabilities and limitations"

### OpenAI Academy
- **Institución o autor**: OpenAI
- **URL**: https://academy.openai.com/ — verificada 2026-12-04
- **Tipo**: taller o bootcamp (tracks + eventos en vivo con réplicas)
- **Cubre**: tracks por perfil: "Apply AI at Work" (prompting, agentes), "Build with AI" (API, Codex), "Lead AI Adoption", "Teach and learn with AI"; bootcamps de Codex
- **Prerrequisitos**: ninguno (según track)
- **Acceso**: gratuito con registro
- **Licencia o términos** (con URL): no encontrado (enlaza OpenAI Terms of Use)
- **Última edición o actualización**: 2025-2026 (plataforma nueva)
- **Por qué cuenta**: la plataforma educativa oficial de OpenAI; gratuita y muy actualizada sobre uso práctico de agentes
- **Uso propuesto**: fuente para resúmenes (track "Build with AI")
- **Puntos de entrada**: track "Build with AI"

### Sebastián Raschka: "Build a Reasoning Model (From Scratch)" y repo "Reasoning from Scratch"
- **Institución o autor**: Sebastian Raschka; Manning
- **URL**: https://sebastianraschka.com/reasoning-from-scratch/ y https://github.com/rasbt/reasoning-from-scratch — verificadas 2026-12-04 (existe; el anuncio de publicación está en el blog del autor, 2026)
- **Tipo**: interactivo (repo con código por capítulos) + libro de pago
- **Cubre**: construir un LLM de razonamiento: evaluación, inference-time scaling (best-of-N, self-refinement), RL con recompensas verificables (GRPO) y destilación
- **Prerrequisitos**: haber hecho (o saber) el LLM-from-scratch de Raschka
- **Acceso**: libro de pago (Manning); repo de código Apache 2.0 y curso gratuito de YouTube
- **Licencia o términos** (con URL): Apache 2.0 — https://github.com/rasbt/reasoning-from-scratch/blob/main/LICENSE
- **Última edición o actualización**: publicado 2025-2026
- **Por qué cuenta**: el único material estructurado abierto sobre cómo funcionan los modelos de razonamiento (o-series/R1), tema central 2025-26
- **Uso propuesto**: profundizar + práctica
- **Puntos de entrada**: capítulo de inference-time scaling (free sample según la página del autor)

### Karpathy: repositorio "nanochat"
- **Institución o autor**: Andrej Karpathy (Eureka Labs)
- **URL**: https://github.com/karpathy/nanochat — verificada 2026-12-04 (~61k estrellas)
- **Tipo**: interactivo (repo con pipeline completo ejecutable)
- **Cubre**: entrenar, evaluar, fine-tunear y servir un ChatGPT completo por ~100 $ (tokenizador, pretraining, SFT, evaluación, inferencia web)
- **Prerrequisitos**: Python/PyTorch sólido y acceso a GPU (para la versión completa)
- **Acceso**: gratuito sin registro
- **Licencia o términos** (con URL): MIT — https://github.com/karpathy/nanochat/blob/master/LICENSE
- **Última edición o actualización**: octubre de 2025
- **Por qué cuenta**: el sucesor "de la vida real" de nanoGPT y material del curso LLM101n de Eureka Labs; permite reproducir un stack LLM completo
- **Uso propuesto**: práctica (laboratorio avanzado)
- **Puntos de entrada**: README con el script de entrenamiento de 4 horas (~100 $)

### ETH Zürich: Large Language Models (Spring 2025)
- **Institución o autor**: ETH Zürich (Ryan Cotterell, Mrinmaya Sachan, Florian Tramèr; Rycolab)
- **URL**: https://rycolab.io/classes/llm-s25/ — verificada 2026-12-04 (llm.ethz.ch redirige aquí)
- **Tipo**: notas de clase (apuntes extensos públicos + slides + assignments)
- **Cubre**: fundamentos matemáticos de los LM (medida, Turing completeness), Transformers, decodificación, transfer learning, prompting, RLHF, seguridad (prompt injection, memorización, privacidad)
- **Prerrequisitos**: matemática fuerte (nivel grad)
- **Acceso**: gratuito sin registro (notas: Parte 1 en arXiv arXiv:2311.04329; grabaciones con contraseña para matriculados)
- **Licencia o términos** (con URL): no encontrado (notas en arXiv con su propia licencia por defecto)
- **Última edición o actualización**: Spring 2025 (habrá Spring 2026 según catálogo — no verificado)
- **Por qué cuenta**: el tratamiento matemático más riguroso disponible abierto; notas en arXiv citables
- **Uso propuesto**: profundizar
- **Puntos de entrada**: apuntes Parte 1 (definiciones formales de LM)

### Harvard CS197: AI Research Experiences
- **Institución o autor**: Universidad de Harvard (Pranav Rajpurkar)
- **URL**: https://cs197.seas.harvard.edu/ — verificada 2026-12-04
- **Tipo**: interactivo (libro de curso gratuito + assignments públicos)
- **Cubre**: cómo hacer investigación con LLMs: leer papers, fine-tuning con HF, PyTorch, gestión de experimentos (W&B), ideas y escritura de papers, GPU en la nube
- **Prerrequisitos**: Python
- **Acceso**: gratuito sin registro (Course Book público en Google Doc)
- **Licencia o términos** (con URL): no encontrado
- **Última edición o actualización**: ediciones 2023-2024 (página vigente)
- **Por qué cuenta**: puente único entre "saber programar" y "hacer investigación reproducible con modelos"; Harvard
- **Uso propuesto**: práctica (assignments) para el tramo final de la ruta
- **Puntos de entrada**: assignments de fine-tuning con Hugging Face

### Maxime Labonne: "LLM Course" (GitHub)
- **Institución o autor**: Maxime Labonne (investigador de industria; autor de "LLM Engineer's Handbook")
- **URL**: https://github.com/mlabonne/llm-course — verificada 2026-12-04 (~85k estrellas)
- **Tipo**: guía o documentación (roadmap con notebooks de Colab)
- **Cubre**: tres roadmaps: fundamentos de ML para LLMs, ingeniero de LLMs (RAG, fine-tuning, cuantización) y científico de LLMs (alignment, evaluación); notebooks ejecutables
- **Prerrequisitos**: Python
- **Acceso**: gratuito sin registro
- **Licencia o términos** (con URL): Apache 2.0 — https://github.com/mlabonne/llm-course/blob/main/LICENSE
- **Última edición o actualización**: mantenido (2025-2026)
- **Por qué cuenta**: uno de los repos de formación en LLMs más populares de GitHub; visión de mapa completo útil para diseñar rutas
- **Uso propuesto**: profundizar + fuente para resúmenes
- **Puntos de entrada**: roadmap "LLM Engineer" (RAG y fine-tuning)

## Movimientos, renombrados y enlaces caídos

- **ai.berkeley.edu (hub clásico de los Pac-Man Projects): caído.** http://ai.berkeley.edu/home.html termina en 404 (verificado 2026-12-04). Los proyectos sobreviven en el sitio por semestre: https://inst.eecs.berkeley.edu/~cs188/fa25/ enlaza Projects 0–5. ML-ING debe apuntar siempre al semestre vigente, no al hub.
- **CMU 11-667 → 11-766 "Large Language Model Applications".** La página oficial cmu-llms.org (verificada) presenta Spring 2026 como 11-766 (Fernando Diaz y Daphne Ippolito) y lista 11-667 como el número de las ediciones Fall 2023/2024/2025 de Graham Neubig. El dominio cmu-llms.org sigue siendo el oficial.
- **CMU 11-711 movió su web.** La edición Fall 2025 está en https://cmu-l3.github.io/anlp-fall2025/ (Sean Welleck); las webs históricas de phontron.com (p. ej., phontron.com/class/anlp-fall2025) redirigen por JavaScript y renderizan vacías para scrapers. La playlist pública de videos es la de Fall 2024.
- **Hugging Face renombró su curso principal.** El antiguo "NLP Course" (huggingface.co/course) es hoy el "LLM Course" en https://huggingface.co/learn/llm-course (verificado: la URL antigua redirige). Además, el repo del Deep RL Course se llama distinto a la URL del curso: huggingface/deep-rl-class (Apache 2.0), y el repo del Audio Course es huggingface/audio-transformers-course.
- **Docs de proveedores movidos:** Anthropic: docs.claude.com → platform.claude.com (302, verificado). OpenAI: platform.openai.com/docs/guides/prompt-engineering → developers.openai.com/api/docs/guides/prompt-engineering (301, verificado). Anthropic Academy: anthropic.com/learn → academy.claude.com (308, verificado).
- **Stanford:** cs221.stanford.edu → stanford-cs221.github.io/autumn2026 (307, verificado); stanford-cs336.github.io → cs336.stanford.edu (301, verificado); llmagents-learning.org → /sp25 como edición vigente (la URL /f25 no existe; la edición intro fue f24).
- **David Silver:** davidsilver.uk/teaching → davidstarsilver.wordpress.com/teaching (301, verificado; la licencia CC BY-NC 4.0 está declarada en la página nueva).
- **incompleteideas.net (Sutton y Barto) usa TLS autofirmado:** WebFetch falla por certificado; la página responde 200 por HTTP/curl (verificado). No es un enlace roto, pero conviene guardarlo con https:// o http:// según el cliente.
- **Princeton COS 597G:** el sitio princeton-nlp.github.io/cos597G devuelve 404; la página oficial vigente es el archivo del curso en el dominio de Princeton: https://www.cs.princeton.edu/courses/archive/fall22/cos597G/ (verificada, Fall 2022, Danqi Chen).
- **MIT 6.034:** sigue publicado en OCW, pero corresponde a Fall 2010 (Patrick Winston) — antiguo, sin actualizaciones; usarlo solo como material histórico.
- **Hugging Face Learn 2026:** la portada ya no lista un curso "NLP" independiente; enlista LLM Course, Context Course, Robotics Course, "a smol course", Agents, Deep RL, Computer Vision, Audio, Open-Source AI Cookbook, ML for Games, Diffusion y ML for 3D (verificado 2026-12-04).

## Vacíos

- **Evaluación de LLMs como tema propio:** no se encontró un curso abierto y verificable dedicado exclusivamente a evaluación/benchmarks de LLMs; el tema queda repartido entre CS336 (módulo de evaluación), CS224N (semana de benchmarking) y el smol course (unidad de evaluation). Un módulo propio de ML-ING podría cubrir este vacío.
- **Seguridad práctica de agentes (red-teaming, prompt injection con laboratorios):** los cursos abiertos tratan la seguridad de forma teórica (MOOC de Berkeley, ETH); no hay laboratorio abierto de calidad y verificable para practicar ataques/defensas de agentes.
- **RLHF/post-training práctico en un solo lugar:** la teoría está bien cubierta (SLP3, CS224N), pero no existe un curso abierto gratuito completo y mantenido solo de post-training con laboratorios (el smol course lo empieza; RLHF completo queda disperso).
- **Recursos de calidad en español para LLMs/agentes:** solo Elements of AI tiene versión oficial en español en esta lista; no se encontró un curso universitario en español, abierto y verificable sobre LLMs o agentes. ML-ING tendrá que generar sus propios resúmenes en español (su propuesta de valor).
- **IA clásica simbólica moderna:** los recursos clásicos (CS188, CS221) siguen centrados en búsqueda/probabilidad; no se encontró un curso abierto actualizado que conecte IA clásica con agentes LLM explícitamente.
- **Certificación abierta de IA responsable:** los cursos de ética verificados (Helsinki, Stanford CS182) no ofrecen certificación gratuita; el área carece de una credencial abierta verificable.

## Tu recomendación

Para el piloto de ML-ING (programadores entrando a ML e IA), incluiría sí o sí:

1. **Karpathy (Zero to Hero + "Intro to LLMs" + "Deep Dive into LLMs")** — la mejor puerta de entrada práctica y motivadora.
2. **Harvard CS50 AI** — estructura completa con proyectos Python autocorregibles y licencia CC BY-NC-SA clara.
3. **Hugging Face LLM Course** — el laboratorio estándar del ecosistema, Apache 2.0, perfecto para practicar.
4. **CS188 (sitio por semestre)** — los proyectos Pac-Man son la mejor práctica de IA clásica para programadores.
5. **Prompt Engineering Guide + guías oficiales de Anthropic y OpenAI** — capa de prompting con fuentes primarias.
6. **HF Agents Course + Berkeley LLM Agents MOOC** — agentes desde lo introductorio hasta la frontera.
7. **SLP3 (Jurafsky y Martin)** — profundización teórica con borrador de agosto de 2026.
8. **Stanford CS336** — el techo técnico: construir un LLM de verdad (para el tramo avanzado).
9. **Raschka LLMs-from-scratch** — puente perfecto entre programar y entrenar un GPT.
10. **AI Index + Ethics of AI (Helsinki)** — módulo de IA responsable con datos y curso abierto.

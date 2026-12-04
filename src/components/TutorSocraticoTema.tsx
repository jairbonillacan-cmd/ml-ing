// Espacio de estudio socrático por tema basado en `socratic-tutor` (Jane Street):
// - Diagnóstico inicial y mapa de dominio 0–5 por subhabilidad (cada idea clave)
// - Bucle socrático: una pregunta a la vez, respuesta propia antes de revelar,
//   evaluación estricta, abogado del diablo ("más difícil") y "solo dímelo"
// - Evaluación final mixta al alcanzar el objetivo (4/5 o 5/5) en todas
// - Mapa ASCII (█/░) y puente bidireccional `save state` / `resume from:` para
//   continuar con un agente usando la skill `socratic-tutor`
'use client';

import {useMemo, useState} from 'react';
import {TabList, Tab} from '@astryxdesign/core/TabList';
import {Card} from '@astryxdesign/core/Card';
import {Button} from '@astryxdesign/core/Button';
import {ToggleButton} from '@astryxdesign/core/ToggleButton';
import {List, ListItem} from '@astryxdesign/core/List';
import {ProgressBar} from '@astryxdesign/core/ProgressBar';
import {Badge} from '@astryxdesign/core/Badge';
import {StatusDot} from '@astryxdesign/core/StatusDot';
import {Banner} from '@astryxdesign/core/Banner';
import {TextArea} from '@astryxdesign/core/TextArea';
import {CodeBlock} from '@astryxdesign/core/CodeBlock';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {Divider} from '@astryxdesign/core/Divider';
import {Icon} from '@astryxdesign/core/Icon';
import {Heading, Text} from '@astryxdesign/core/Text';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {useToast} from '@astryxdesign/core/Toast';
import {useSocratico} from '@/progress/SocraticContext';
import {useProgreso} from '@/progress/ProgressContext';
import {useEstudio} from '@/progress/StudyContext';
import {
  NIVEL_ETIQUETAS,
  TIPO_PREGUNTA_META,
  generarPromptTutorSocratico,
  renderizarMapaAscii,
  resumenDominioTema,
  seleccionarSiguientePregunta,
  subhabilidadInicial,
  type NivelDominio,
  type ResultadoEvaluacion,
  type TipoPreguntaSocratica,
} from '@/progress/socratico';

type VistaSocratica = 'sesion' | 'mapa' | 'puente' | 'lectura';

const NIVELES_DIAGNOSTICO: readonly {nivel: NivelDominio; corto: string}[] = [
  {nivel: 0, corto: '0 · Nuevo'},
  {nivel: 1, corto: '1 · Me suena'},
  {nivel: 2, corto: '2 · Lo sigo'},
  {nivel: 3, corto: '3 · Con ayuda'},
  {nivel: 4, corto: '4 · Por confirmar'},
];

function varianteDotNivel(nivel: NivelDominio): 'neutral' | 'warning' | 'accent' | 'success' {
  if (nivel >= 4) return 'success';
  if (nivel === 3) return 'accent';
  if (nivel >= 1) return 'warning';
  return 'neutral';
}

function pistaTemaSubhabilidad(idea: string): string {
  // Oculta la respuesta completa pero ofrece el eje conceptual (primeras palabras clave)
  const palabras = idea.split(/\s+/);
  if (palabras.length <= 5) return 'este concepto clave del tema';
  return `${palabras.slice(0, 5).join(' ')}…`;
}

export function TutorSocraticoTema({
  temaId,
  temaTitulo,
  rutaNombre,
  moduloNombre,
  ideas,
}: {
  temaId: string;
  temaTitulo: string;
  rutaNombre: string;
  moduloNombre: string;
  ideas: string[];
}) {
  const {
    socratic,
    temaDe,
    guardarDiagnostico,
    registrarEvaluacion,
    completarEvaluacionFinal,
    definirObjetivo,
    importarMapaAscii,
  } = useSocratico();
  const {temaCompletado, alternarTema} = useProgreso();
  const {notaDeTema} = useEstudio();
  const toast = useToast();

  const temaEstado = temaDe(temaId);
  const objetivo = socratic.objetivo;
  const ahoraIso = new Date().toISOString();

  const [vista, setVista] = useState<VistaSocratica>('mapa');
  const [diagnosticoDraft, setDiagnosticoDraft] = useState<NivelDominio[]>(() =>
    ideas.map(() => 0),
  );
  const [mostrandoDiagnostico, setMostrandoDiagnostico] = useState(false);

  // Estado de la pregunta socrática activa (una pregunta a la vez)
  const [indiceActivo, setIndiceActivo] = useState<number | null>(null);
  const [tipoActivo, setTipoActivo] = useState<TipoPreguntaSocratica>('prediccion');
  const [respuestaTexto, setRespuestaTexto] = useState('');
  const [revelada, setRevelada] = useState(false);
  const [ultimoFeedback, setUltimoFeedback] = useState<string | null>(null);

  // Estado de evaluación final mixta
  const [enEvaluacionFinal, setEnEvaluacionFinal] = useState(false);
  const [ordenFinal, setOrdenFinal] = useState<number[]>([]);
  const [pasoFinal, setPasoFinal] = useState(0);
  const [aciertosFinal, setAciertosFinal] = useState(0);

  // Estado del puente `save state` / `resume from:`
  const [textoImportar, setTextoImportar] = useState('');

  const resumen = useMemo(
    () => resumenDominioTema(temaEstado, ideas.length, objetivo, ahoraIso),
    [temaEstado, ideas.length, objetivo, ahoraIso],
  );

  const mapaAscii = useMemo(
    () => renderizarMapaAscii(temaTitulo, ideas, temaEstado, objetivo),
    [temaTitulo, ideas, temaEstado, objetivo],
  );

  const promptTutor = useMemo(
    () =>
      generarPromptTutorSocratico(
        {id: temaId, titulo: temaTitulo, rutaNombre, moduloNombre, ideasClave: ideas},
        temaEstado,
        objetivo,
        notaDeTema(temaId),
      ),
    [temaId, temaTitulo, rutaNombre, moduloNombre, ideas, temaEstado, objetivo, notaDeTema],
  );

  if (ideas.length === 0) return null;

  const prepararSiguientePregunta = (ultimoIdx?: number) => {
    const siguiente = seleccionarSiguientePregunta(
      temaDe(temaId),
      ideas.length,
      objetivo,
      new Date().toISOString(),
      ultimoIdx,
    );
    if (!siguiente) return;
    setIndiceActivo(siguiente.indiceSub);
    setTipoActivo(siguiente.tipo);
    setRespuestaTexto('');
    setRevelada(false);
  };

  const iniciarSesionEn = (indice?: number) => {
    setEnEvaluacionFinal(false);
    setUltimoFeedback(null);
    if (indice !== undefined) {
      const sub = temaEstado?.subhabilidades[String(indice)] ?? subhabilidadInicial();
      setIndiceActivo(indice);
      setTipoActivo(
        sub.nivel <= 1
          ? 'prediccion'
          : sub.nivel === 2
            ? 'explicacion'
            : sub.nivel === 3
              ? 'aplicacion'
              : 'abogado-diablo',
      );
      setRespuestaTexto('');
      setRevelada(false);
      setMostrandoDiagnostico(false);
    } else if (!temaEstado?.diagnosticoHecho) {
      setMostrandoDiagnostico(true);
    } else {
      setMostrandoDiagnostico(false);
      prepararSiguientePregunta(indiceActivo ?? undefined);
    }
    setVista('sesion');
  };

  const confirmarDiagnostico = () => {
    guardarDiagnostico(temaId, diagnosticoDraft);
    setMostrandoDiagnostico(false);
    // Elegir la primera subhabilidad de menor nivel tras el diagnóstico
    const menor = diagnosticoDraft.reduce<number>(
      (mejorIdx, nivel, idx, arr) => (nivel < arr[mejorIdx] ? idx : mejorIdx),
      0,
    );
    const nivelInicial = diagnosticoDraft[menor] >= 4 ? 3 : diagnosticoDraft[menor];
    setIndiceActivo(menor);
    setTipoActivo(
      nivelInicial <= 1 ? 'prediccion' : nivelInicial === 2 ? 'explicacion' : 'aplicacion',
    );
    setRespuestaTexto('');
    setRevelada(false);
    setUltimoFeedback('Mapa inicial creado. Recuerda: los niveles 4 y 5 se ganan demostrando dominio sin mirar.');
    toast({body: 'Diagnóstico guardado: mapa de dominio 0–5 listo', uniqueID: `diag-${temaId}`});
  };

  const calificarRespuesta = (resultado: ResultadoEvaluacion) => {
    if (indiceActivo === null) return;
    const salida = registrarEvaluacion(temaId, indiceActivo, resultado, tipoActivo);
    setUltimoFeedback(salida.mensajeFeedback);

    if (enEvaluacionFinal) {
      const nuevosAciertos = aciertosFinal + (resultado === 'solida' ? 1 : 0);
      setAciertosFinal(nuevosAciertos);
      const siguientePaso = pasoFinal + 1;
      if (siguientePaso >= ordenFinal.length) {
        const aprobada = nuevosAciertos === ordenFinal.length;
        completarEvaluacionFinal(temaId, aprobada);
        setEnEvaluacionFinal(false);
        setVista('mapa');
        if (aprobada) {
          if (!temaCompletado(temaId)) {
            alternarTema(temaId);
          }
          toast({
            body: `¡Evaluación final aprobada (${nuevosAciertos}/${ordenFinal.length})! Tema completado.`,
            uniqueID: `eval-final-${temaId}`,
          });
        } else {
          toast({
            body: `Evaluación mixta: ${nuevosAciertos}/${ordenFinal.length} sólidas. Seguimos reforzando las débiles.`,
            uniqueID: `eval-final-${temaId}`,
          });
        }
      } else {
        setPasoFinal(siguientePaso);
        setIndiceActivo(ordenFinal[siguientePaso]);
        setTipoActivo(siguientePaso === ordenFinal.length - 1 ? 'abogado-diablo' : 'aplicacion');
        setRespuestaTexto('');
        setRevelada(false);
      }
      return;
    }

    // Evaluar si ya alcanzó el objetivo en todas las subhabilidades
    const nuevoResumen = resumenDominioTema(
      salida.estado.temas[temaId],
      ideas.length,
      objetivo,
      new Date().toISOString(),
    );
    if (nuevoResumen.listoParaEvaluacionFinal && !temaCompletado(temaId)) {
      toast({
        body: `¡Todas las subhabilidades llegaron a ${objetivo}/5! Ya puedes hacer la evaluación final.`,
        uniqueID: `listo-eval-${temaId}`,
      });
    }

    // Pasar a la siguiente pregunta socrática (intercalando)
    const siguiente = seleccionarSiguientePregunta(
      salida.estado.temas[temaId],
      ideas.length,
      objetivo,
      new Date().toISOString(),
      indiceActivo,
    );
    if (siguiente) {
      setIndiceActivo(siguiente.indiceSub);
      setTipoActivo(siguiente.tipo);
      setRespuestaTexto('');
      setRevelada(false);
    }
  };

  const iniciarEvaluacionFinal = () => {
    const indices = ideas.map((_, i) => i).reverse();
    setOrdenFinal(indices);
    setPasoFinal(0);
    setAciertosFinal(0);
    setEnEvaluacionFinal(true);
    setMostrandoDiagnostico(false);
    setIndiceActivo(indices[0]);
    setTipoActivo('aplicacion');
    setRespuestaTexto('');
    setRevelada(false);
    setUltimoFeedback(
      'Evaluación final mixta: responde todas las subhabilidades de forma sólida e independiente para cerrar el tema.',
    );
    setVista('sesion');
  };

  const aplicarImportacionMapa = () => {
    const actualizadas = importarMapaAscii(temaId, textoImportar, ideas.length);
    if (actualizadas === 0) {
      toast({
        type: 'error',
        body: 'No encontré líneas con niveles N/5 en el texto pegado.',
        uniqueID: `imp-mapa-${temaId}`,
      });
      return;
    }
    setTextoImportar('');
    setVista('mapa');
    toast({
      body: `Se actualizaron ${actualizadas} subhabilidades desde el mapa importado.`,
      uniqueID: `imp-mapa-${temaId}`,
    });
  };

  const metaPregunta = TIPO_PREGUNTA_META[tipoActivo];
  const subActiva =
    indiceActivo !== null
      ? (temaEstado?.subhabilidades[String(indiceActivo)] ?? subhabilidadInicial())
      : subhabilidadInicial();

  return (
    <VStack gap={4}>
      <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
        <TabList
          value={vista}
          onChange={(v) => {
            const nueva = v as VistaSocratica;
            if (nueva === 'sesion' && indiceActivo === null && !mostrandoDiagnostico) {
              iniciarSesionEn();
              return;
            }
            setVista(nueva);
          }}
          size="sm"
          hasDivider
        >
          <Tab value="mapa" label={`Mapa 0–5 (${resumen.porcentaje}%)`} />
          <Tab value="sesion" label="Sesión socrática" />
          <Tab value="puente" label="Tutor IA (save state)" />
          <Tab value="lectura" label="Lista rápida" />
        </TabList>

        <HStack gap={1.5} vAlign="center">
          <Text type="supporting" color="secondary">
            Objetivo:
          </Text>
          <ToggleButton
            size="sm"
            label="4/5"
            isPressed={objetivo === 4}
            onPressedChange={() => definirObjetivo(4)}
          />
          <ToggleButton
            size="sm"
            label="5/5"
            isPressed={objetivo === 5}
            onPressedChange={() => definirObjetivo(5)}
          />
        </HStack>
      </HStack>

      {vista === 'mapa' && (
        <VStack gap={4}>
          <VStack gap={1}>
            <ProgressBar
              label="Dominio socrático del tema"
              value={resumen.porcentaje}
              max={100}
              hasValueLabel
              formatValueLabel={(v) => `${v}%`}
              variant={resumen.listoParaEvaluacionFinal ? 'success' : 'accent'}
            />
            <Text type="supporting" color="secondary" hasTabularNumbers>
              {resumen.alcanzaronObjetivo} de {resumen.total} subhabilidades en objetivo ({objetivo}
              /5) · Escala estricta: 0 Sin iniciar → 4 Independiente → 5 Puedo enseñarlo
            </Text>
          </VStack>

          {!temaEstado?.diagnosticoHecho ? (
            <Banner
              status="info"
              title="Empieza con un diagnóstico de 30 segundos"
              description="Ubica tu nivel inicial (0–4) en cada subhabilidad del tema y entrena con una pregunta socrática a la vez, repaso espaciado y abogado del diablo."
              endContent={
                <Button
                  label="Iniciar diagnóstico"
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setMostrandoDiagnostico(true);
                    setVista('sesion');
                  }}
                />
              }
            />
          ) : resumen.listoParaEvaluacionFinal && !temaEstado.evaluacionFinalSuperada ? (
            <Banner
              status="success"
              title="¡Listo para la evaluación final mixta!"
              description={`Todas las subhabilidades alcanzaron ${objetivo}/5. Supera una ronda mixta sin pistas para validar el dominio completo del tema.`}
              endContent={
                <Button
                  label="Evaluación final"
                  variant="primary"
                  size="sm"
                  onClick={iniciarEvaluacionFinal}
                />
              }
            />
          ) : temaEstado.evaluacionFinalSuperada ? (
            <Banner
              status="success"
              title="Evaluación final superada"
              description="Puedes volver a entrenarte con repasos espaciados o subir el objetivo a 5/5 (defensa de casos borde)."
              endContent={
                <Button
                  label="Practicar repaso"
                  variant="secondary"
                  size="sm"
                  onClick={() => iniciarSesionEn()}
                />
              }
            />
          ) : (
            <HStack gap={2} wrap="wrap">
              <Button
                label="Continuar sesión socrática"
                variant="primary"
                size="sm"
                onClick={() => iniciarSesionEn()}
              />
              <Button
                label="Repetir diagnóstico"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setMostrandoDiagnostico(true);
                  setVista('sesion');
                }}
              />
            </HStack>
          )}

          <List hasDividers edge="outset">
            {ideas.map((idea, idx) => {
              const sub = temaEstado?.subhabilidades[String(idx)] ?? subhabilidadInicial();
              const esFoco = resumen.focoActual === idx;
              return (
                <ListItem
                  key={idx}
                  itemKey={idx}
                  align="first-line"
                  startContent={
                    <StatusDot
                      variant={varianteDotNivel(sub.nivel)}
                      label={`Nivel ${sub.nivel} de 5: ${NIVEL_ETIQUETAS[sub.nivel]}`}
                    />
                  }
                  label={
                    <HStack gap={2} vAlign="center" wrap="wrap">
                      <Text weight="medium" textWrap="pretty">
                        {idx + 1}. {idea}
                      </Text>
                      {esFoco && <Badge variant="info" label="Foco actual" />}
                    </HStack>
                  }
                  description={
                    <Text type="supporting" color="secondary" hasTabularNumbers>
                      Nivel {sub.nivel}/5 · {NIVEL_ETIQUETAS[sub.nivel]}
                      {sub.verificacionesIndependientes > 0
                        ? ` · ${sub.verificacionesIndependientes} comprob. indep.`
                        : ''}
                      {sub.casoBordeSuperado ? ' · Caso borde superado' : ''}
                    </Text>
                  }
                  endContent={
                    <Button
                      label="Practicar"
                      variant={esFoco ? 'primary' : 'secondary'}
                      size="sm"
                      onClick={() => iniciarSesionEn(idx)}
                    />
                  }
                />
              );
            })}
          </List>

          <Collapsible
            defaultIsOpen={false}
            trigger={<Text weight="medium">Ver mapa ASCII (formato socratic-tutor)</Text>}
          >
            <CodeBlock
              code={mapaAscii}
              language="plaintext"
              title="Mapa de habilidades"
              hasLanguageLabel={false}
              hasCopyButton
              width="100%"
            />
          </Collapsible>
        </VStack>
      )}

      {vista === 'sesion' && mostrandoDiagnostico && (
        <Card variant="muted" padding={5} elevation="low">
          <VStack gap={4}>
            <VStack gap={1}>
              <Heading level={3}>Diagnóstico inicial (0–4)</Heading>
              <Text color="secondary" textWrap="pretty">
                Marca honestamente en qué punto partes en cada subhabilidad. Los niveles 4 y 5 no se
                regalan: si eliges «4 · Por confirmar», el tutor te ubicará en 3/5 y te pedirá
                demostrarlo en una pregunta real.
              </Text>
            </VStack>

            <VStack gap={3}>
              {ideas.map((idea, idx) => (
                <VStack key={idx} gap={1.5}>
                  <Text weight="medium" textWrap="pretty">
                    {idx + 1}. {idea}
                  </Text>
                  <HStack gap={1.5} wrap="wrap">
                    {NIVELES_DIAGNOSTICO.map((op) => (
                      <ToggleButton
                        key={op.nivel}
                        size="sm"
                        label={op.corto}
                        isPressed={diagnosticoDraft[idx] === op.nivel}
                        onPressedChange={() =>
                          setDiagnosticoDraft((prev) =>
                            prev.map((val, i) => (i === idx ? op.nivel : val)),
                          )
                        }
                      />
                    ))}
                  </HStack>
                </VStack>
              ))}
            </VStack>

            <HStack gap={2} wrap="wrap">
              <Button
                label="Crear mapa inicial y empezar"
                variant="primary"
                onClick={confirmarDiagnostico}
              />
              <Button
                label="Volver al mapa"
                variant="ghost"
                onClick={() => {
                  setMostrandoDiagnostico(false);
                  setVista('mapa');
                }}
              />
            </HStack>
          </VStack>
        </Card>
      )}

      {vista === 'sesion' && !mostrandoDiagnostico && indiceActivo !== null && (
        <VStack gap={3}>
          {ultimoFeedback && (
            <Banner
              status="info"
              title="Evaluación del paso anterior"
              description={ultimoFeedback}
              isDismissable
              dismissLabel="Cerrar aviso"
              onDismiss={() => setUltimoFeedback(null)}
            />
          )}

          <Card variant="muted" padding={5} elevation="low">
            <VStack gap={4}>
              <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
                <HStack gap={2} vAlign="center" wrap="wrap">
                  <Badge
                    variant={
                      enEvaluacionFinal
                        ? 'warning'
                        : tipoActivo === 'abogado-diablo'
                          ? 'purple'
                          : tipoActivo === 'repaso-espaciado'
                            ? 'info'
                            : 'neutral'
                    }
                    label={
                      enEvaluacionFinal
                        ? `Evaluación final (${pasoFinal + 1}/${ordenFinal.length})`
                        : metaPregunta.titulo
                    }
                  />
                  <Text type="supporting" color="secondary" hasTabularNumbers>
                    Subhabilidad {indiceActivo + 1} de {ideas.length} · Nivel actual{' '}
                    {subActiva.nivel}/5 ({NIVEL_ETIQUETAS[subActiva.nivel]})
                  </Text>
                </HStack>

                {!enEvaluacionFinal && (
                  <HStack gap={1.5}>
                    <Button
                      label="Más fácil"
                      variant="ghost"
                      size="sm"
                      isDisabled={tipoActivo === 'prediccion'}
                      onClick={() =>
                        setTipoActivo((t) =>
                          t === 'abogado-diablo'
                            ? 'aplicacion'
                            : t === 'aplicacion'
                              ? 'explicacion'
                              : 'prediccion',
                        )
                      }
                    />
                    <Button
                      label="Más difícil"
                      variant="ghost"
                      size="sm"
                      isDisabled={tipoActivo === 'abogado-diablo'}
                      onClick={() =>
                        setTipoActivo((t) =>
                          t === 'prediccion'
                            ? 'explicacion'
                            : t === 'explicacion'
                              ? 'aplicacion'
                              : 'abogado-diablo',
                        )
                      }
                    />
                  </HStack>
                )}
              </HStack>

              <VStack gap={2}>
                <Heading level={3} textWrap="pretty">
                  {metaPregunta.consigna}
                </Heading>
                <Text type="supporting" color="secondary">
                  Foco de la pregunta: {pistaTemaSubhabilidad(ideas[indiceActivo])}
                </Text>
              </VStack>

              <TextArea
                label="Tu respuesta o razonamiento (antes de revelar la referencia)"
                description={metaPregunta.ayuda}
                placeholder="Escribe tu explicación, predicción o contraejemplo con tus propias palabras…"
                rows={4}
                value={respuestaTexto}
                onChange={setRespuestaTexto}
                width="100%"
              />

              {!revelada ? (
                <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
                  <Button
                    label="Comprobar contra la referencia"
                    variant="primary"
                    isDisabled={respuestaTexto.trim().length === 0}
                    onClick={() => setRevelada(true)}
                  />
                  <Button
                    label="Solo dímelo (revelar sin crédito)"
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setRevelada(true);
                      if (respuestaTexto.trim().length === 0) {
                        setRespuestaTexto('(Solicitó ver la referencia directamente)');
                      }
                    }}
                  />
                </HStack>
              ) : (
                <VStack gap={4}>
                  <Divider />
                  <VStack gap={1.5}>
                    <Text type="label" color="secondary">
                      Referencia del tema (subhabilidad {indiceActivo + 1})
                    </Text>
                    <Text type="large" textWrap="pretty">
                      {ideas[indiceActivo]}
                    </Text>
                  </VStack>

                  <VStack gap={2}>
                    <Text type="label" color="secondary">
                      Sé estricto al evaluarte (una respuesta vaga cuenta como parcial o fallo):
                    </Text>
                    <HStack gap={2} wrap="wrap">
                      <Button
                        label="No la supe / Me confundí"
                        variant="destructive"
                        size="sm"
                        onClick={() => calificarRespuesta('incorrecto')}
                      />
                      <Button
                        label="Parcial / Con ayuda"
                        variant="secondary"
                        size="sm"
                        onClick={() => calificarRespuesta('parcial')}
                      />
                      <Button
                        label="Sólida e independiente"
                        variant="primary"
                        size="sm"
                        icon={<Icon icon="check" size="sm" />}
                        onClick={() => calificarRespuesta('solida')}
                      />
                    </HStack>
                  </VStack>
                </VStack>
              )}
            </VStack>
          </Card>
        </VStack>
      )}

      {vista === 'puente' && (
        <VStack gap={4}>
          <Text color="secondary" textWrap="pretty">
            Este proyecto incluye instalada la skill <strong>socratic-tutor</strong> (de Jane
            Street). Copia este bloque y pégalo en Antigravity, Claude o cualquier chat de IA para
            tener una tutoría socrática viva partiendo de tu mapa 0–5 exacto. Al terminar, pide{' '}
            <strong>«save state»</strong> y pega el mapa de vuelta abajo para sincronizar tus
            niveles aquí.
          </Text>

          <CodeBlock
            code={promptTutor}
            language="markdown"
            title="Prompt listo para copiar (resume from:)"
            hasCopyButton
            width="100%"
            maxHeight={320}
          />

          <Divider />

          <VStack gap={2}>
            <Heading level={3}>Importar niveles desde «save state»</Heading>
            <TextArea
              label="Pega el mapa de habilidades actualizado por tu tutor IA"
              description="Reconoce cualquier línea con formato N/5 (por ejemplo: 1. Vectores... [████████░░] 4/5)."
              placeholder="1. Subhabilidad... [████████░░] 4/5 * independiente"
              rows={4}
              value={textoImportar}
              onChange={setTextoImportar}
              width="100%"
            />
            <HStack>
              <Button
                label="Actualizar mapa 0–5"
                variant="secondary"
                size="sm"
                isDisabled={textoImportar.trim().length === 0}
                onClick={aplicarImportacionMapa}
              />
            </HStack>
          </VStack>
        </VStack>
      )}

      {vista === 'lectura' && (
        <List listStyle="disc">
          {ideas.map((idea, i) => {
            const sub = temaEstado?.subhabilidades[String(i)] ?? subhabilidadInicial();
            return (
              <ListItem
                key={i}
                align="first-line"
                label={<Text textWrap="pretty">{idea}</Text>}
                endContent={
                  sub.nivel > 0 ? (
                    <HStack gap={1.5} vAlign="center">
                      <StatusDot
                        variant={varianteDotNivel(sub.nivel)}
                        label={`Nivel ${sub.nivel} de 5`}
                      />
                      <Text type="supporting" color="secondary" hasTabularNumbers>
                        {sub.nivel}/5
                      </Text>
                    </HStack>
                  ) : undefined
                }
              />
            );
          })}
        </List>
      )}
    </VStack>
  );
}

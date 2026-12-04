// Centro de estudio socrático (/estudiar):
// - Cola de repaso espaciado e intercalado entre todos los temas estudiados
// - Bucle interactivo de una pregunta a la vez con evaluación estricta 0–5
// - Resumen de dominio por ruta y acceso rápido a iniciar diagnósticos
// - Referencia de comandos de la skill `socratic-tutor` instalada en el proyecto
'use client';

import {useMemo, useState} from 'react';
import {Card} from '@astryxdesign/core/Card';
import {Grid} from '@astryxdesign/core/Grid';
import {Button} from '@astryxdesign/core/Button';
import {Banner} from '@astryxdesign/core/Banner';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {Divider} from '@astryxdesign/core/Divider';
import {List, ListItem} from '@astryxdesign/core/List';
import {ProgressBar} from '@astryxdesign/core/ProgressBar';
import {RadioList, RadioListItem} from '@astryxdesign/core/RadioList';
import {StatusDot} from '@astryxdesign/core/StatusDot';
import {TextArea} from '@astryxdesign/core/TextArea';
import {Icon} from '@astryxdesign/core/Icon';
import {Heading, Text} from '@astryxdesign/core/Text';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {useToast} from '@astryxdesign/core/Toast';
import {useSocratico} from '@/progress/SocraticContext';
import {
  NIVEL_ETIQUETAS,
  construirColaRepaso,
  obtenerPreguntaSocratica,
  resumenDominioTema,
  type ItemColaRepaso,
  type ObjetivoDominio,
  type ResultadoEvaluacion,
  type TemaCatalogoSocratico,
} from '@/progress/socratico';
import {pluralizar} from '@/content/formato';

export interface RutaEstudioResumen {
  id: string;
  nombre: string;
  primerTemaId: string;
  primerTemaTitulo: string;
  temaIds: string[];
  totalIdeas: number;
}

export function CentroEstudioSocratico({
  temas,
  rutas,
}: {
  temas: TemaCatalogoSocratico[];
  rutas: RutaEstudioResumen[];
}) {
  const {socratic, registrarEvaluacion, definirObjetivo} = useSocratico();
  const toast = useToast();

  const [enSesion, setEnSesion] = useState(false);
  const [respuestaTexto, setRespuestaTexto] = useState('');
  const [revelada, setRevelada] = useState(false);
  const [ultimoFeedback, setUltimoFeedback] = useState<string | null>(null);

  const ahoraIso = new Date().toISOString();
  const cola = useMemo(
    () => construirColaRepaso(socratic, temas, ahoraIso, 25),
    [socratic, temas, ahoraIso],
  );

  const vencidos = useMemo(() => cola.filter((c) => c.vencido), [cola]);
  const temasEvaluados = Object.keys(socratic.temas).length;

  const itemActivo: ItemColaRepaso | undefined = cola[0];
  const temaActivo = itemActivo ? temas.find((t) => t.id === itemActivo.temaId) : undefined;
  const preguntaActiva = itemActivo
    ? obtenerPreguntaSocratica({
        temaTitulo: itemActivo.temaTitulo,
        ideasClave: temaActivo?.ideasClave ?? [itemActivo.ideaTexto],
        indiceSub: itemActivo.indiceSub,
        tipo: itemActivo.tipo,
        preguntasSocraticas: temaActivo?.preguntasSocraticas,
      })
    : null;

  const calificarActual = (resultado: ResultadoEvaluacion) => {
    if (!itemActivo) return;
    const salida = registrarEvaluacion(
      itemActivo.temaId,
      itemActivo.indiceSub,
      resultado,
      itemActivo.tipo,
    );
    setUltimoFeedback(`${itemActivo.temaTitulo}: ${salida.mensajeFeedback}`);
    setRespuestaTexto('');
    setRevelada(false);
    toast({
      body: `${itemActivo.temaTitulo} · ${salida.nivelAnterior}/5 → ${salida.nivelNuevo}/5`,
      uniqueID: 'repaso-socratico',
    });
  };

  return (
    <VStack gap={6}>
      <Card variant="muted" padding={5} elevation="low">
        <VStack gap={4}>
          <HStack hAlign="between" vAlign="center" wrap="wrap" gap={3}>
            <VStack gap={1}>
              <Heading level={2}>Cola de repaso espaciado</Heading>
              <Text color="secondary" textWrap="pretty">
                Intercala repasos vencidos y subhabilidades por debajo de tu objetivo ({socratic.objetivo}
                /5). Fallar un repaso baja un nivel para reforzarlo a tiempo.
              </Text>
            </VStack>
            <RadioList
              label="Objetivo de dominio"
              orientation="horizontal"
              value={String(socratic.objetivo)}
              onChange={(v) => definirObjetivo(Number(v) as ObjetivoDominio)}
            >
              <RadioListItem value="4" label="4/5 Independiente" />
              <RadioListItem value="5" label="5/5 Puedo enseñarlo" />
            </RadioList>
          </HStack>

          <HStack gap={4} wrap="wrap" vAlign="center">
            <HStack gap={1.5} vAlign="center">
              <StatusDot
                variant={vencidos.length > 0 ? 'warning' : 'success'}
                label="Repasos vencidos"
              />
              <Text type="supporting" color="secondary" hasTabularNumbers>
                {pluralizar(vencidos.length, 'repaso vencido', 'repasos vencidos')}
              </Text>
            </HStack>
            <HStack gap={1.5} vAlign="center">
              <StatusDot variant="accent" label="Subhabilidades en cola" />
              <Text type="supporting" color="secondary" hasTabularNumbers>
                {pluralizar(cola.length, 'subhabilidad en cola', 'subhabilidades en cola')}
              </Text>
            </HStack>
            <HStack gap={1.5} vAlign="center">
              <StatusDot variant="neutral" label="Temas con mapa" />
              <Text type="supporting" color="secondary" hasTabularNumbers>
                {pluralizar(temasEvaluados, 'tema con mapa', 'temas con mapa')}
              </Text>
            </HStack>
          </HStack>

          {cola.length === 0 ? (
            <Banner
              status="info"
              title="Tu cola socrática está vacía por ahora"
              description="Entra a cualquier tema abajo y completa su diagnóstico de 30 segundos en la pestaña «Estudio socrático (0–5)» para alimentar tu mapa y tu cola de repaso espaciado."
            />
          ) : !enSesion ? (
            <HStack gap={2} wrap="wrap">
              <Button
                label={`Iniciar sesión de repaso (${cola.length})`}
                variant="primary"
                onClick={() => {
                  setEnSesion(true);
                  setRespuestaTexto('');
                  setRevelada(false);
                }}
              />
            </HStack>
          ) : itemActivo && preguntaActiva ? (
            <VStack gap={4}>
              {ultimoFeedback && (
                <Banner
                  status="info"
                  title="Último resultado"
                  description={ultimoFeedback}
                  isDismissable
                  dismissLabel="Cerrar aviso"
                  onDismiss={() => setUltimoFeedback(null)}
                />
              )}

              <Divider />

              <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
                <HStack gap={2} vAlign="center" wrap="wrap">
                  <StatusDot
                    variant={itemActivo.vencido ? 'warning' : 'accent'}
                    label={itemActivo.vencido ? 'Repaso vencido' : preguntaActiva.titulo}
                  />
                  <Text type="supporting" weight="medium">
                    {itemActivo.vencido ? 'Repaso espaciado vencido' : preguntaActiva.titulo}
                  </Text>
                  <Text type="supporting" color="secondary" hasTabularNumbers>
                    · {itemActivo.temaTitulo} ({itemActivo.rutaNombre}) · Nivel {itemActivo.nivel}/5
                    ({NIVEL_ETIQUETAS[itemActivo.nivel]})
                  </Text>
                </HStack>
                <Button
                  label="Pausar sesión"
                  variant="ghost"
                  size="sm"
                  onClick={() => setEnSesion(false)}
                />
              </HStack>

              <VStack gap={2}>
                <Heading level={3} textWrap="pretty">
                  {preguntaActiva.consigna}
                </Heading>
                {preguntaActiva.pista && !revelada && (
                  <Collapsible
                    key={`${itemActivo.temaId}-${itemActivo.indiceSub}`}
                    defaultIsOpen={false}
                    trigger={
                      <Text type="supporting" color="secondary">
                        Necesito una pista
                      </Text>
                    }
                  >
                    <Text type="supporting" color="secondary" textWrap="pretty">
                      {preguntaActiva.pista}
                    </Text>
                  </Collapsible>
                )}
              </VStack>

              <TextArea
                label="Tu respuesta antes de ver la referencia"
                description={preguntaActiva.ayuda}
                placeholder="Razona, predice o defiende tu respuesta aquí…"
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
                    label="Solo dímelo"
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
                <VStack gap={3}>
                  <Divider />
                  <VStack gap={1}>
                    <Text type="label" color="secondary">
                      Referencia ({itemActivo.temaTitulo})
                    </Text>
                    <Text type="large" textWrap="pretty">
                      {itemActivo.ideaTexto}
                    </Text>
                  </VStack>
                  <HStack gap={2} wrap="wrap">
                    <Button
                      label="No la supe / Me confundí"
                      variant="destructive"
                      size="sm"
                      onClick={() => calificarActual('incorrecto')}
                    />
                    <Button
                      label="Parcial / Con ayuda"
                      variant="secondary"
                      size="sm"
                      onClick={() => calificarActual('parcial')}
                    />
                    <Button
                      label="Sólida e independiente"
                      variant="primary"
                      size="sm"
                      icon={<Icon icon="check" size="sm" />}
                      onClick={() => calificarActual('solida')}
                    />
                    <Button
                      label="Abrir tema completo"
                      variant="ghost"
                      size="sm"
                      href={`/temas/${itemActivo.temaId}#socratico`}
                    />
                  </HStack>
                </VStack>
              )}
            </VStack>
          ) : null}
        </VStack>
      </Card>

      <VStack gap={3}>
        <Heading level={2}>Dominio socrático por ruta (0–5)</Heading>
        <Grid columns={{minWidth: 300, max: 2}} gap={4} align="stretch">
          {rutas.map((ruta) => {
            const temasConMapa = ruta.temaIds.filter((id) => Boolean(socratic.temas[id]));
            let sumaPorcentajes = 0;
            let temasListos = 0;
            for (const temaId of temasConMapa) {
              const tInfo = temas.find((t) => t.id === temaId);
              if (!tInfo) continue;
              const r = resumenDominioTema(
                socratic.temas[temaId],
                tInfo.ideasClave.length,
                socratic.objetivo,
                ahoraIso,
              );
              sumaPorcentajes += r.porcentaje;
              if (r.listoParaEvaluacionFinal) temasListos += 1;
            }
            const promedioGlobal =
              ruta.temaIds.length > 0 ? Math.round(sumaPorcentajes / ruta.temaIds.length) : 0;

            return (
              <Card key={ruta.id} variant="default" padding={4} elevation="low">
                <VStack gap={3} height="100%" vAlign="between">
                  <VStack gap={1.5}>
                    <Heading level={3}>{ruta.nombre}</Heading>
                    <Text type="supporting" color="secondary" hasTabularNumbers>
                      {temasConMapa.length} de {ruta.temaIds.length} temas diagnosticados ·{' '}
                      {temasListos} en objetivo ({socratic.objetivo}/5)
                    </Text>
                    <ProgressBar
                      label={`Dominio socrático en ${ruta.nombre}`}
                      value={promedioGlobal}
                      max={100}
                      hasValueLabel
                      formatValueLabel={(v) => `${v}%`}
                      variant={promedioGlobal === 100 ? 'success' : 'accent'}
                    />
                  </VStack>
                  <HStack gap={2} wrap="wrap">
                    <Button
                      label="Diagnosticar primer tema"
                      variant="primary"
                      size="sm"
                      href={`/temas/${ruta.primerTemaId}#socratico`}
                    />
                    <Button
                      label="Elegir tema en ruta"
                      variant="secondary"
                      size="sm"
                      href={`/rutas/${ruta.id}`}
                    />
                  </HStack>
                </VStack>
              </Card>
            );
          })}
        </Grid>
      </VStack>

      <Divider />

      <VStack gap={3}>
        <Heading level={2}>Cómo funciona el método socrático</Heading>
        <List hasDividers edge="outset">
          <ListItem
            startContent={<StatusDot variant="accent" label="Escala" />}
            label={<Text weight="medium">Escala estricta de niveles 0 a 5</Text>}
            description={
              <Text type="supporting" color="secondary">
                0 Sin iniciar · 1 Me suena · 2 Puedo seguirlo · 3 Con ayuda · 4 Independiente
                (requiere ≥2 comprobaciones independientes) · 5 Puedo enseñarlo (exige defender un
                caso borde).
              </Text>
            }
          />
          <ListItem
            startContent={<StatusDot variant="warning" label="Repaso" />}
            label={<Text weight="medium">Una pregunta a la vez y repaso espaciado</Text>}
            description={
              <Text type="supporting" color="secondary">
                Escribe siempre tu razonamiento antes de mirar la referencia. Si fallas un repaso
                espaciado, el nivel baja automáticamente para volver a practicar ese punto.
              </Text>
            }
          />
          <ListItem
            startContent={<StatusDot variant="success" label="Puente IA" />}
            label={<Text weight="medium">Tutoría viva con tu asistente de IA (save state / resume from:)</Text>}
            description={
              <Text type="supporting" color="secondary">
                En la pestaña «Estudio socrático» de cualquier tema puedes copiar tu mapa 0–5 listo
                para continuar la conversación en un chat de IA y reimportar tus niveles al volver.
              </Text>
            }
          />
        </List>
      </VStack>
    </VStack>
  );
}

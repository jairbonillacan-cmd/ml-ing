// Estudio enfocado por pestañas para cada tema (/temas/[topicId]):
// 1. Aprender (síntesis Markdown + ideas clave + CTA al estudio socrático)
// 2. Estudio socrático (0–5) (diagnóstico, preguntas autorales y Tutor IA)
// 3. Práctica y notas (checklist comprobable + cuaderno personal)
// 4. Profundizar (fuentes universitarias verificadas)
// Sincroniza pestaña con hashes (#socratico, #ideas-clave, #practica, #profundizar).
'use client';

import {useEffect, useMemo, useState, type ReactNode} from 'react';
import {TabList, Tab} from '@astryxdesign/core/TabList';
import {List, ListItem} from '@astryxdesign/core/List';
import {Button} from '@astryxdesign/core/Button';
import {Divider} from '@astryxdesign/core/Divider';
import {Heading, Text} from '@astryxdesign/core/Text';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import type {PreguntaSocratica} from '@/content/schema';
import {useSocratico} from '@/progress/SocraticContext';
import {useEstudio} from '@/progress/StudyContext';
import {resumenDominioTema} from '@/progress/socratico';
import {TutorSocraticoTema} from '@/components/TutorSocraticoTema';
import {PracticaInteractiva} from '@/components/PracticaInteractiva';
import {NotasPersonalesTema} from '@/components/NotasPersonalesTema';
import {
  RecursosTemaInteractivos,
  type RecursoVista,
} from '@/components/RecursosTemaInteractivos';

type PestanaTema = 'aprender' | 'socratico' | 'practica' | 'recursos';

function pestanaDesdeHash(hash: string): PestanaTema | null {
  const limpio = hash.replace(/^#/, '').toLowerCase();
  if (limpio === 'socratico' || limpio === 'ideas-clave') return 'socratico';
  if (limpio === 'practica' || limpio === 'notas') return 'practica';
  if (limpio === 'profundizar' || limpio === 'recursos') return 'recursos';
  if (limpio === 'resumen' || limpio === 'aprender') return 'aprender';
  return null;
}

export function EspacioEstudioTema({
  temaId,
  temaTitulo,
  rutaNombre,
  moduloNombre,
  ideas,
  preguntasSocraticas,
  criterios,
  pasos,
  recursos,
  resumenNode,
  practicaIntroNode,
}: {
  temaId: string;
  temaTitulo: string;
  rutaNombre: string;
  moduloNombre: string;
  ideas: string[];
  preguntasSocraticas?: PreguntaSocratica[];
  criterios: string[];
  pasos: string[];
  recursos: RecursoVista[];
  resumenNode: ReactNode;
  practicaIntroNode: ReactNode;
}) {
  const [pestana, setPestana] = useState<PestanaTema>('aprender');
  const {socratic, temaDe} = useSocratico();
  const {pasoMarcado, notaDeTema} = useEstudio();

  useEffect(() => {
    const aplicarHash = () => {
      const destino = pestanaDesdeHash(window.location.hash);
      if (destino) setPestana(destino);
    };
    aplicarHash();
    window.addEventListener('hashchange', aplicarHash);
    return () => window.removeEventListener('hashchange', aplicarHash);
  }, []);

  const temaSoc = temaDe(temaId);
  const resumenSoc = useMemo(
    () => resumenDominioTema(temaSoc, ideas.length, socratic.objetivo),
    [temaSoc, ideas.length, socratic.objetivo],
  );

  const totalChecks = pasos.length + criterios.length;
  const marcadosChecks =
    pasos.filter((_, i) => pasoMarcado(temaId, `paso-${i}`)).length +
    criterios.filter((_, i) => pasoMarcado(temaId, `criterio-${i}`)).length;
  const tieneNotas = notaDeTema(temaId).trim().length > 0;

  const etiquetaSocratico = temaSoc?.diagnosticoHecho
    ? `Estudio socrático (${resumenSoc.porcentaje}%)`
    : 'Estudio socrático (0–5)';

  const etiquetaPractica =
    marcadosChecks > 0 && totalChecks > 0
      ? `Práctica y notas (${marcadosChecks}/${totalChecks})`
      : tieneNotas
        ? 'Práctica y notas ·'
        : 'Práctica y notas';

  return (
    <VStack gap={5}>
      <TabList
        value={pestana}
        onChange={(v) => setPestana(v as PestanaTema)}
        size="md"
        hasDivider
      >
        <Tab value="aprender" label="Aprender" />
        <Tab value="socratico" label={etiquetaSocratico} />
        <Tab value="practica" label={etiquetaPractica} />
        <Tab value="recursos" label={`Profundizar (${recursos.length})`} />
      </TabList>

      {pestana === 'aprender' && (
        <VStack gap={5}>
          {resumenNode}

          {ideas.length > 0 && (
            <>
              <Divider />
              <VStack gap={3}>
                <Heading level={2}>Ideas clave del tema</Heading>
                <List listStyle="disc">
                  {ideas.map((idea, i) => (
                    <ListItem
                      key={i}
                      align="first-line"
                      label={<Text textWrap="pretty">{idea}</Text>}
                    />
                  ))}
                </List>
                <HStack gap={2} wrap="wrap">
                  <Button
                    label="Evaluar mi dominio (0–5) →"
                    variant="primary"
                    size="sm"
                    onClick={() => setPestana('socratico')}
                  />
                  <Button
                    label="Ir a la práctica"
                    variant="secondary"
                    size="sm"
                    onClick={() => setPestana('practica')}
                  />
                </HStack>
              </VStack>
            </>
          )}
        </VStack>
      )}

      {pestana === 'socratico' && (
        <TutorSocraticoTema
          temaId={temaId}
          temaTitulo={temaTitulo}
          rutaNombre={rutaNombre}
          moduloNombre={moduloNombre}
          ideas={ideas}
          preguntasSocraticas={preguntasSocraticas}
        />
      )}

      {pestana === 'practica' && (
        <VStack gap={5}>
          <PracticaInteractiva temaId={temaId} criterios={criterios} pasos={pasos}>
            {practicaIntroNode}
          </PracticaInteractiva>

          <Divider />

          <VStack gap={2}>
            <Heading level={3}>Cuaderno personal</Heading>
            <NotasPersonalesTema temaId={temaId} siempreAbierto />
          </VStack>
        </VStack>
      )}

      {pestana === 'recursos' && (
        <VStack gap={3}>
          <Text color="secondary" textWrap="pretty">
            Fuentes universitarias y documentación oficial elegidas para este tema. Los enlaces se
            marcan como verificados solo cuando se comprobó la URL; los recursos sin licencia
            abierta se enlazan, nunca se copian.
          </Text>
          <RecursosTemaInteractivos recursos={recursos} />
        </VStack>
      )}
    </VStack>
  );
}

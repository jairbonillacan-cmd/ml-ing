// Práctica interactiva con casillas comprobables para los criterios de logro
// y los pasos sugeridos, persistidas en localStorage (ml-ing.study.v1).
// El enunciado Markdown llega prerrenderizado desde el servidor como children.
'use client';

import type {ReactNode} from 'react';
import {CheckboxInput} from '@astryxdesign/core/CheckboxInput';
import {ProgressBar} from '@astryxdesign/core/ProgressBar';
import {Banner} from '@astryxdesign/core/Banner';
import {Button} from '@astryxdesign/core/Button';
import {Heading, Text} from '@astryxdesign/core/Text';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {useToast} from '@astryxdesign/core/Toast';
import {useEstudio} from '@/progress/StudyContext';
import {useProgreso} from '@/progress/ProgressContext';

export function PracticaInteractiva({
  temaId,
  criterios,
  pasos,
  children,
}: {
  temaId: string;
  criterios: string[];
  pasos: string[];
  children: ReactNode;
}) {
  const {pasoMarcado, alternarPaso} = useEstudio();
  const {temaCompletado, alternarTema} = useProgreso();
  const toast = useToast();

  const clavesCriterios = criterios.map((_, i) => `criterio-${i}`);
  const clavesPasos = pasos.map((_, i) => `paso-${i}`);
  const todasLasClaves = [...clavesPasos, ...clavesCriterios];
  const marcados = todasLasClaves.filter((c) => pasoMarcado(temaId, c)).length;
  const total = todasLasClaves.length;
  const todoListo = total > 0 && marcados === total;
  const yaCompletado = temaCompletado(temaId);

  const alMarcar = (clave: string, nuevoValor: boolean) => {
    alternarPaso(temaId, clave);
    if (nuevoValor && marcados + 1 === total && total > 0) {
      toast({
        body: '¡Completaste todos los pasos y criterios de esta práctica!',
        uniqueID: `practica-completa-${temaId}`,
      });
    }
  };

  return (
    <VStack gap={4}>
      {children}

      {total > 0 && (
        <VStack gap={1}>
          <ProgressBar
            label="Avance de la práctica"
            value={marcados}
            max={total}
            hasValueLabel
            formatValueLabel={(v, m) => `${v}/${m}`}
            variant={todoListo ? 'success' : 'accent'}
          />
          <Text type="supporting" color="secondary" hasTabularNumbers>
            {marcados} de {total} comprobaciones marcadas (se guardan automáticamente)
          </Text>
        </VStack>
      )}

      {pasos.length > 0 && (
        <VStack gap={2}>
          <Heading level={3}>Pasos sugeridos</Heading>
          <VStack gap={2}>
            {pasos.map((paso, i) => {
              const clave = `paso-${i}`;
              const checked = pasoMarcado(temaId, clave);
              return (
                <CheckboxInput
                  key={clave}
                  label={`${i + 1}. ${paso}`}
                  value={checked}
                  onChange={(nuevo) => alMarcar(clave, nuevo)}
                />
              );
            })}
          </VStack>
        </VStack>
      )}

      {criterios.length > 0 && (
        <VStack gap={2}>
          <Heading level={3}>Criterios de logro (autoevaluación)</Heading>
          <VStack gap={2}>
            {criterios.map((criterio, i) => {
              const clave = `criterio-${i}`;
              const checked = pasoMarcado(temaId, clave);
              return (
                <CheckboxInput
                  key={clave}
                  label={criterio}
                  value={checked}
                  onChange={(nuevo) => alMarcar(clave, nuevo)}
                />
              );
            })}
          </VStack>
        </VStack>
      )}

      {todoListo && !yaCompletado && (
        <Banner
          status="success"
          title="¡Práctica completada!"
          description="Marcaste todos los pasos y criterios de logro de este tema. ¿Quieres marcar el tema como completado?"
          endContent={
            <HStack gap={2}>
              <Button
                label="Marcar tema completado"
                variant="primary"
                size="sm"
                onClick={() => {
                  alternarTema(temaId);
                  toast({
                    body: 'Tema marcado como completado',
                    uniqueID: `tema-estado-${temaId}`,
                  });
                }}
              />
            </HStack>
          }
        />
      )}
    </VStack>
  );
}

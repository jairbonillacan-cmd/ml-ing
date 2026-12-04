// Avance de un conjunto de temas (ruta, módulo o total): barra de progreso
// accesible con porcentaje y conteo. Client: lee el progreso local.
'use client';

import {ProgressBar} from '@astryxdesign/core/ProgressBar';
import {Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/Layout';
import {useProgreso} from '@/progress/ProgressContext';
import {avanceDeTemas, type Avance} from '@/progress/model';

export function etiquetaAvance(avance: Avance): string {
  if (avance.total === 0) return 'Sin temas todavía';
  return `${avance.completados} de ${avance.total} temas`;
}

export function AvanceTemas({
  label,
  temaIds,
  variante = 'accent',
  compacto = false,
}: {
  label: string;
  temaIds: readonly string[];
  variante?: 'accent' | 'success' | 'neutral';
  compacto?: boolean;
}) {
  const {progress} = useProgreso();
  const avance = avanceDeTemas(progress ?? {version: 1, updatedAt: '', completados: {}}, temaIds);
  const completa = avance.total > 0 && avance.completados === avance.total;

  if (compacto) {
    return (
      <ProgressBar
        label={etiquetaAvance(avance)}
        value={avance.completados}
        max={avance.total || 1}
        hasValueLabel
        formatValueLabel={(valor, max) => `${Math.round((valor / (max || 1)) * 100)}%`}
        variant={completa ? 'success' : variante}
      />
    );
  }

  return (
    <VStack gap={1}>
      <ProgressBar
        label={label}
        value={avance.completados}
        max={avance.total || 1}
        hasValueLabel
        formatValueLabel={(valor, max) => `${Math.round((valor / (max || 1)) * 100)}%`}
        variant={completa ? 'success' : variante}
      />
      <Text type="supporting" color="secondary" hasTabularNumbers>
        {etiquetaAvance(avance)}
      </Text>
    </VStack>
  );
}

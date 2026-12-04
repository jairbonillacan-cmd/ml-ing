// Galería interactiva de rutas en el inicio: filtro por área con TabList y
// cuadrícula de tarjetas Astryx con acento suave, progreso en vivo y salto
// directo al siguiente tema pendiente de cada ruta.
'use client';

import {useState} from 'react';
import {Grid} from '@astryxdesign/core/Grid';
import {Card} from '@astryxdesign/core/Card';
import {TabList, Tab} from '@astryxdesign/core/TabList';
import {Badge} from '@astryxdesign/core/Badge';
import {Button} from '@astryxdesign/core/Button';
import {StatusDot} from '@astryxdesign/core/StatusDot';
import {Heading, Text} from '@astryxdesign/core/Text';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {AvanceTemas} from '@/components/AvanceTemas';
import {useProgreso} from '@/progress/ProgressContext';
import {avanceDeTemas, progresoVacio, siguienteTemaPendiente} from '@/progress/model';
import {formatearDuracion, pluralizar} from '@/content/formato';

export interface RutaTarjetaResumen {
  id: string;
  nombre: string;
  descripcion: string;
  areaId: string;
  areaNombre: string;
  modulosCount: number;
  temaIds: string[];
  minutosTotales: number;
  isProvisional?: boolean;
}

export interface AreaFiltroResumen {
  id: string;
  nombre: string;
  rutasCount: number;
}

const DOT_POR_RUTA: Record<string, 'accent' | 'success' | 'warning' | 'neutral'> = {
  'ruta-ml-ia-programadores': 'accent',
  'ruta-ia-clasica-refuerzo': 'success',
  'ruta-llms-avanzados': 'warning',
  'ruta-ingenieria-software': 'neutral',
};

export function TarjetasRutasInicio({
  areas,
  rutas,
}: {
  areas: AreaFiltroResumen[];
  rutas: RutaTarjetaResumen[];
}) {
  const [areaActiva, setAreaActiva] = useState<string>('todas');
  const {progress} = useProgreso();
  const estado = progress ?? progresoVacio();

  const rutasVisibles =
    areaActiva === 'todas' ? rutas : rutas.filter((r) => r.areaId === areaActiva);

  return (
    <VStack gap={4}>
      <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
        <Heading level={2}>Rutas de aprendizaje</Heading>
        <TabList value={areaActiva} onChange={setAreaActiva} size="sm" hasDivider>
          <Tab value="todas" label={`Todas (${rutas.length})`} />
          {areas.map((area) => (
            <Tab key={area.id} value={area.id} label={`${area.nombre} (${area.rutasCount})`} />
          ))}
        </TabList>
      </HStack>

      <Grid columns={{minWidth: 320, max: 2}} gap={4} align="stretch">
        {rutasVisibles.map((ruta) => {
          const av = avanceDeTemas(estado, ruta.temaIds);
          const siguienteId = siguienteTemaPendiente(estado, ruta.temaIds);
          const dotVariante = DOT_POR_RUTA[ruta.id] ?? 'accent';
          const empezo = av.completados > 0;
          const completa = av.total > 0 && av.completados === av.total;

          return (
            <Card key={ruta.id} variant="default" padding={5} elevation="low">
              <VStack gap={4} height="100%" vAlign="between">
                <VStack gap={3}>
                  <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
                    <HStack gap={1.5} vAlign="center">
                      <StatusDot variant={dotVariante} label={ruta.areaNombre} />
                      <Text type="supporting" weight="medium" color="secondary">
                        {ruta.areaNombre}
                      </Text>
                    </HStack>
                    <Text type="supporting" color="secondary" hasTabularNumbers>
                      {pluralizar(ruta.modulosCount, 'módulo', 'módulos')} ·{' '}
                      {pluralizar(ruta.temaIds.length, 'tema', 'temas')}
                      {ruta.minutosTotales > 0
                        ? ` · ≈ ${formatearDuracion(ruta.minutosTotales)}`
                        : ''}
                    </Text>
                  </HStack>

                  <VStack gap={1.5}>
                    <HStack gap={2} vAlign="center" wrap="wrap">
                      <Heading level={3} textWrap="balance">
                        {ruta.nombre}
                      </Heading>
                      {ruta.isProvisional && <Badge variant="warning" label="Provisional" />}
                    </HStack>
                    <Text color="secondary" textWrap="pretty">
                      {ruta.descripcion}
                    </Text>
                  </VStack>
                </VStack>

                <VStack gap={3}>
                  <AvanceTemas
                    label={`Avance en ${ruta.nombre}`}
                    temaIds={ruta.temaIds}
                    compacto
                  />

                  <HStack gap={2} wrap="wrap">
                    {siguienteId ? (
                      <Button
                        label={empezo ? 'Continuar ruta' : 'Empezar ruta'}
                        variant="primary"
                        size="sm"
                        href={`/temas/${siguienteId}`}
                      />
                    ) : (
                      <Button
                        label={completa ? 'Repasar ruta' : 'Ver ruta'}
                        variant="primary"
                        size="sm"
                        href={`/rutas/${ruta.id}`}
                      />
                    )}
                    <Button
                      label="Ver temario"
                      variant="secondary"
                      size="sm"
                      href={`/rutas/${ruta.id}`}
                    />
                  </HStack>
                </VStack>
              </VStack>
            </Card>
          );
        })}
      </Grid>
    </VStack>
  );
}

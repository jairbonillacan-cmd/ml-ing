// Banner "Continuar donde lo dejaste" + racha de estudio y actividad reciente
// real calculada desde localStorage (sin métricas vacías cuando el usuario aún
// no ha empezado).
'use client';

import {useMemo} from 'react';
import {Banner} from '@astryxdesign/core/Banner';
import {Button} from '@astryxdesign/core/Button';
import {Badge} from '@astryxdesign/core/Badge';
import {Link} from '@astryxdesign/core/Link';
import {Text} from '@astryxdesign/core/Text';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {useProgreso} from '@/progress/ProgressContext';
import {
  avanceDeTemas,
  minutosRestantes,
  progresoVacio,
  siguienteTemaPendiente,
} from '@/progress/model';
import {calcularActividadEstudio} from '@/progress/estudio';
import {formatearDuracion, pluralizar} from '@/content/formato';

export interface TemaIndiceContinuar {
  id: string;
  titulo: string;
  rutaNombre: string;
  moduloNombre: string;
  minutosEstimados?: number;
}

export function ContinuarEstudio({temas}: {temas: TemaIndiceContinuar[]}) {
  const {progress} = useProgreso();

  const porId = useMemo(() => new Map(temas.map((t) => [t.id, t])), [temas]);

  if (temas.length === 0) return null;

  const estado = progress ?? progresoVacio();
  const ids = temas.map((t) => t.id);
  const avance = avanceDeTemas(estado, ids);
  const siguienteId = siguienteTemaPendiente(estado, ids);
  const actividad =
    avance.completados > 0
      ? calcularActividadEstudio(estado, new Date().toISOString(), 3)
      : null;

  const bloqueActividad =
    actividad && actividad.recientes.length > 0 ? (
      <HStack gap={3} wrap="wrap" vAlign="center">
        {actividad.rachaDias > 0 && (
          <Badge
            variant="success"
            label={`Racha: ${pluralizar(actividad.rachaDias, 'día', 'días')}`}
          />
        )}
        <Text type="supporting" color="secondary">
          Completados recientemente:
        </Text>
        {actividad.recientes.map((item) => {
          const info = porId.get(item.temaId);
          if (!info) return null;
          return (
            <Link key={item.temaId} href={`/temas/${item.temaId}`} hasUnderline>
              <Text type="supporting">{info.titulo}</Text>
            </Link>
          );
        })}
      </HStack>
    ) : null;

  if (!siguienteId) {
    return (
      <VStack gap={3}>
        <Banner
          status="success"
          title="¡Completaste todo el catálogo!"
          description={`Marcaste ${pluralizar(avance.total, 'tema', 'temas')} como completados. Puedes repasar cualquiera o explorar la biblioteca de recursos.`}
          endContent={<Button label="Ver recursos" variant="secondary" href="/recursos" />}
        />
        {bloqueActividad}
      </VStack>
    );
  }

  const siguiente = porId.get(siguienteId) ?? temas[0];
  const pendientes = avance.total - avance.completados;
  const minRest = minutosRestantes(estado, temas);
  const tiempoTexto = minRest > 0 ? ` · ≈ ${formatearDuracion(minRest)} restantes` : '';

  if (avance.completados === 0) {
    return (
      <Banner
        status="info"
        title={`Empieza por: ${siguiente.titulo}`}
        description={`${siguiente.rutaNombre} · ${siguiente.moduloNombre}. Cada tema incluye síntesis en español, tarjetas de repaso, práctica comprobable y fuentes verificadas.`}
        endContent={
          <Button label="Empezar ahora" variant="primary" href={`/temas/${siguiente.id}`} />
        }
      />
    );
  }

  return (
    <VStack gap={3}>
      <Banner
        status="info"
        title={`Continúa con: ${siguiente.titulo}`}
        description={`${siguiente.rutaNombre} · ${siguiente.moduloNombre} · Te faltan ${pluralizar(pendientes, 'tema', 'temas')}${tiempoTexto}`}
        endContent={
          <Button label="Continuar" variant="primary" href={`/temas/${siguiente.id}`} />
        }
      />
      {bloqueActividad}
    </VStack>
  );
}

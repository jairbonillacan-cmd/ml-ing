// Banner "Continuar donde lo dejaste" para la página de inicio:
// calcula el primer tema pendiente y el tiempo estimado restante sobre el
// progreso local. Mientras `progress` no carga, muestra un estado neutro.
'use client';

import {Banner} from '@astryxdesign/core/Banner';
import {Button} from '@astryxdesign/core/Button';
import {useProgreso} from '@/progress/ProgressContext';
import {
  avanceDeTemas,
  minutosRestantes,
  progresoVacio,
  siguienteTemaPendiente,
} from '@/progress/model';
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
  if (temas.length === 0) return null;

  const estado = progress ?? progresoVacio();
  const ids = temas.map((t) => t.id);
  const avance = avanceDeTemas(estado, ids);
  const siguienteId = siguienteTemaPendiente(estado, ids);

  if (!siguienteId) {
    return (
      <Banner
        status="success"
        title="¡Completaste todo el catálogo!"
        description={`Marcaste ${pluralizar(avance.total, 'tema', 'temas')} como completados. Puedes repasar cualquiera o explorar la biblioteca de recursos.`}
        endContent={<Button label="Ver recursos" variant="secondary" href="/recursos" />}
      />
    );
  }

  const siguiente = temas.find((t) => t.id === siguienteId) ?? temas[0];
  const pendientes = avance.total - avance.completados;
  const minRest = minutosRestantes(estado, temas);
  const tiempoTexto = minRest > 0 ? ` · ≈ ${formatearDuracion(minRest)} restantes` : '';

  if (avance.completados === 0) {
    return (
      <Banner
        status="info"
        title={`Empieza por: ${siguiente.titulo}`}
        description={`${siguiente.rutaNombre} · ${siguiente.moduloNombre}. Cada tema incluye síntesis en español, práctica autoevaluable y fuentes verificadas.`}
        endContent={
          <Button label="Empezar ahora" variant="primary" href={`/temas/${siguiente.id}`} />
        }
      />
    );
  }

  return (
    <Banner
      status="info"
      title={`Continúa con: ${siguiente.titulo}`}
      description={`${siguiente.rutaNombre} · ${siguiente.moduloNombre} · Te faltan ${pluralizar(pendientes, 'tema', 'temas')}${tiempoTexto}`}
      endContent={
        <Button label="Continuar" variant="primary" href={`/temas/${siguiente.id}`} />
      }
    />
  );
}

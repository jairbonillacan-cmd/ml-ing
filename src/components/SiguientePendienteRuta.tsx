// Navegación al pie de un tema: anterior, siguiente y acceso directo al
// siguiente tema pendiente de la ruta cuando conviene saltar temas ya vistos.
'use client';

import {Button} from '@astryxdesign/core/Button';
import {Banner} from '@astryxdesign/core/Banner';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {useProgreso} from '@/progress/ProgressContext';
import {progresoVacio, siguienteTemaPendiente} from '@/progress/model';

export interface EnlaceTemaCorto {
  id: string;
  titulo: string;
  moduloNombre: string;
}

export function NavegacionTema({
  temaActualId,
  rutaId,
  rutaNombre,
  anterior,
  siguiente,
  temasRuta,
}: {
  temaActualId: string;
  rutaId: string;
  rutaNombre: string;
  anterior?: EnlaceTemaCorto;
  siguiente?: EnlaceTemaCorto;
  temasRuta: EnlaceTemaCorto[];
}) {
  const {progress, temaCompletado} = useProgreso();
  const actualCompletado = temaCompletado(temaActualId);
  const estado = progress ?? progresoVacio();

  // Buscar primero un pendiente posterior al tema actual; si no hay, cualquiera de la ruta.
  const indiceActual = temasRuta.findIndex((t) => t.id === temaActualId);
  const posteriores = indiceActual >= 0 ? temasRuta.slice(indiceActual + 1) : [];
  const siguientePendienteId =
    siguienteTemaPendiente(
      estado,
      posteriores.map((t) => t.id),
    ) ??
    siguienteTemaPendiente(
      estado,
      temasRuta.filter((t) => t.id !== temaActualId).map((t) => t.id),
    );

  const siguientePendiente = siguientePendienteId
    ? temasRuta.find((t) => t.id === siguientePendienteId)
    : undefined;

  const mostrarBannerSiguiente =
    actualCompletado && siguientePendiente && siguientePendiente.id !== temaActualId;

  const rutaCompleta = actualCompletado && !siguientePendiente;

  return (
    <VStack gap={4}>
      {mostrarBannerSiguiente && (
        <Banner
          status="success"
          title="Tema completado"
          description={`Siguiente tema pendiente en ${rutaNombre}: ${siguientePendiente.titulo} (${siguientePendiente.moduloNombre}).`}
          endContent={
            <Button
              label="Ir al siguiente pendiente →"
              variant="primary"
              href={`/temas/${siguientePendiente.id}`}
            />
          }
        />
      )}

      {rutaCompleta && (
        <Banner
          status="success"
          title={`¡Completaste toda la ruta «${rutaNombre}»!`}
          description="Puedes volver al índice de rutas para continuar con otra área o explorar la biblioteca de recursos."
          endContent={
            <Button label="Volver a la ruta" variant="secondary" href={`/rutas/${rutaId}`} />
          }
        />
      )}

      {(anterior || siguiente) && (
        <HStack hAlign="between" wrap="wrap" gap={3}>
          {anterior ? (
            <Button
              label={`← Anterior: ${anterior.titulo}`}
              variant="ghost"
              href={`/temas/${anterior.id}`}
            />
          ) : (
            <Button
              label={`← Volver a ${rutaNombre}`}
              variant="ghost"
              href={`/rutas/${rutaId}`}
            />
          )}
          {siguiente && (
            <Button
              label={`Siguiente: ${siguiente.titulo} →`}
              variant="secondary"
              href={`/temas/${siguiente.id}`}
            />
          )}
        </HStack>
      )}
    </VStack>
  );
}

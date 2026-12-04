// Vista interactiva de los módulos de una ruta:
// - Banner "Continuar / Empezar ruta" hacia el primer tema pendiente
// - Índice rápido por módulo con conteo de avance (para rutas largas)
// - Filtro Switch "Mostrar solo temas pendientes"
'use client';

import {useState} from 'react';
import {Heading, Text} from '@astryxdesign/core/Text';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Divider} from '@astryxdesign/core/Divider';
import {Banner} from '@astryxdesign/core/Banner';
import {Button} from '@astryxdesign/core/Button';
import {Switch} from '@astryxdesign/core/Switch';
import {Link} from '@astryxdesign/core/Link';
import {EmptyState} from '@astryxdesign/core/EmptyState';
import {AvanceTemas} from '@/components/AvanceTemas';
import {ListaTemasModulo, type TemaResumen} from '@/components/ListaTemasModulo';
import {useProgreso} from '@/progress/ProgressContext';
import {
  avanceDeTemas,
  minutosRestantes,
  progresoVacio,
  siguienteTemaPendiente,
} from '@/progress/model';
import {formatearDuracion, pluralizar} from '@/content/formato';

export interface ModuloVista {
  id: string;
  nombre: string;
  descripcion: string;
  temas: TemaResumen[];
}

export function VistaRutaModulos({
  rutaNombre,
  modulos,
}: {
  rutaNombre: string;
  modulos: ModuloVista[];
}) {
  const [soloPendientes, setSoloPendientes] = useState(false);
  const {progress, temaCompletado} = useProgreso();

  const estado = progress ?? progresoVacio();
  const todosLosTemas = modulos.flatMap((m) => m.temas);
  const idsRuta = todosLosTemas.map((t) => t.id);
  const avanceRuta = avanceDeTemas(estado, idsRuta);
  const siguienteId = siguienteTemaPendiente(estado, idsRuta);
  const siguienteTema = siguienteId
    ? todosLosTemas.find((t) => t.id === siguienteId)
    : undefined;
  const minRestRuta = minutosRestantes(estado, todosLosTemas);

  const modulosVisibles = modulos
    .map((modulo, indiceOriginal) => ({
      modulo,
      indiceOriginal,
      temasFiltrados: soloPendientes
        ? modulo.temas.filter((t) => !temaCompletado(t.id))
        : modulo.temas,
    }))
    .filter((item) => !soloPendientes || item.temasFiltrados.length > 0);

  return (
    <VStack gap={5}>
      <AvanceTemas label={`Avance en ${rutaNombre}`} temaIds={idsRuta} />

      {siguienteTema ? (
        <Banner
          status="info"
          title={
            avanceRuta.completados === 0
              ? `Primer tema: ${siguienteTema.titulo}`
              : `Siguiente tema pendiente: ${siguienteTema.titulo}`
          }
          description={
            minRestRuta > 0
              ? `Te faltan ${pluralizar(avanceRuta.total - avanceRuta.completados, 'tema', 'temas')} (≈ ${formatearDuracion(minRestRuta)}).`
              : `Te faltan ${pluralizar(avanceRuta.total - avanceRuta.completados, 'tema', 'temas')}.`
          }
          endContent={
            <Button
              label={avanceRuta.completados === 0 ? 'Empezar ruta' : 'Continuar ruta'}
              variant="primary"
              href={`/temas/${siguienteTema.id}`}
            />
          }
        />
      ) : (
        <Banner
          status="success"
          title="¡Ruta completada!"
          description={`Terminaste los ${pluralizar(avanceRuta.total, 'tema', 'temas')} de ${rutaNombre}.`}
        />
      )}

      {modulos.length >= 3 && (
        <VStack gap={2}>
          <Text type="label" color="secondary">
            Ir a un módulo
          </Text>
          <HStack gap={2} wrap="wrap">
            {modulos.map((modulo, idx) => {
              const av = avanceDeTemas(
                estado,
                modulo.temas.map((t) => t.id),
              );
              return (
                <Link key={modulo.id} href={`#${modulo.id}`} hasUnderline>
                  <Text type="supporting">
                    {idx + 1}. {modulo.nombre} ({av.completados}/{av.total})
                  </Text>
                </Link>
              );
            })}
          </HStack>
        </VStack>
      )}

      <HStack hAlign="between" vAlign="center" wrap="wrap" gap={3}>
        <Switch
          label="Mostrar solo temas pendientes"
          value={soloPendientes}
          onChange={setSoloPendientes}
          size="sm"
        />
        {soloPendientes && (
          <Text type="supporting" color="secondary">
            {pluralizar(avanceRuta.total - avanceRuta.completados, 'tema pendiente', 'temas pendientes')}
          </Text>
        )}
      </HStack>

      <Divider />

      {modulosVisibles.length === 0 ? (
        <EmptyState
          title="No quedan temas pendientes en esta ruta"
          description="Ya completaste todos los temas. Desactiva el filtro si quieres repasar el temario completo."
          actions={
            <Button
              label="Mostrar todos los temas"
              variant="secondary"
              onClick={() => setSoloPendientes(false)}
            />
          }
        />
      ) : (
        modulosVisibles.map(({modulo, indiceOriginal, temasFiltrados}, pos) => {
          const idsTemas = modulo.temas.map((t) => t.id);
          const minutosModulo = modulo.temas.reduce(
            (n, t) => n + (t.minutosEstimados ?? 0),
            0,
          );
          return (
            <VStack key={modulo.id} gap={3}>
              <VStack gap={1}>
                <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
                  <Heading level={2} id={modulo.id}>
                    {indiceOriginal + 1}. {modulo.nombre}
                  </Heading>
                  {minutosModulo > 0 && (
                    <Text type="supporting" color="secondary">
                      ≈ {formatearDuracion(minutosModulo)}
                    </Text>
                  )}
                </HStack>
                <Text color="secondary" textWrap="pretty">
                  {modulo.descripcion}
                </Text>
              </VStack>
              <AvanceTemas
                label={`Avance en ${modulo.nombre}`}
                temaIds={idsTemas}
                variante="neutral"
              />
              <ListaTemasModulo temas={temasFiltrados} />
              {pos < modulosVisibles.length - 1 && <Divider />}
            </VStack>
          );
        })
      )}
    </VStack>
  );
}

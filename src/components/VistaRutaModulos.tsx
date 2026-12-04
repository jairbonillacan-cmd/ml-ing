// Mapa interactivo de módulos de una ruta:
// - Banner "Continuar / Empezar ruta" hacia el primer tema pendiente
// - Filtro rápido por texto dentro de la ruta + Switch "Solo pendientes"
// - Módulos desplegables (Collapsible) con conteo en vivo y botón Expandir/Contraer
'use client';

import {useDeferredValue, useMemo, useState} from 'react';
import {Heading, Text} from '@astryxdesign/core/Text';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Divider} from '@astryxdesign/core/Divider';
import {Banner} from '@astryxdesign/core/Banner';
import {Button} from '@astryxdesign/core/Button';
import {Switch} from '@astryxdesign/core/Switch';
import {TextInput} from '@astryxdesign/core/TextInput';
import {Collapsible} from '@astryxdesign/core/Collapsible';
import {StatusDot} from '@astryxdesign/core/StatusDot';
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
import {normalizarTexto, palabrasDeConsulta} from '@/content/busqueda';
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
  const [filtroTexto, setFiltroTexto] = useState('');
  const [abiertos, setAbiertos] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(modulos.map((m) => [m.id, true])),
  );

  const filtroDiferido = useDeferredValue(filtroTexto);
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

  const palabras = useMemo(() => palabrasDeConsulta(filtroDiferido), [filtroDiferido]);
  const hayFiltroTexto = palabras.length > 0;

  const modulosVisibles = useMemo(() => {
    return modulos
      .map((modulo, indiceOriginal) => {
        const moduloCoincide =
          hayFiltroTexto &&
          palabras.every((p) =>
            normalizarTexto(`${modulo.nombre} ${modulo.descripcion}`).includes(p),
          );

        const temasFiltrados = modulo.temas.filter((t) => {
          if (soloPendientes && temaCompletado(t.id)) return false;
          if (!hayFiltroTexto || moduloCoincide) return true;
          const textoTema = normalizarTexto(`${t.titulo} ${modulo.nombre}`);
          return palabras.every((p) => textoTema.includes(p));
        });

        return {modulo, indiceOriginal, temasFiltrados};
      })
      .filter((item) => item.temasFiltrados.length > 0);
  }, [modulos, hayFiltroTexto, palabras, soloPendientes, temaCompletado]);

  const todosAbiertos = modulos.every((m) => abiertos[m.id] !== false);

  const alternarTodos = () => {
    const objetivo = !todosAbiertos;
    setAbiertos(Object.fromEntries(modulos.map((m) => [m.id, objetivo])));
  };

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

      <VStack gap={3}>
        <TextInput
          type="search"
          label="Filtrar temas en esta ruta"
          isLabelHidden
          placeholder="Filtrar temas o módulos en esta ruta…"
          startIcon="search"
          value={filtroTexto}
          onChange={setFiltroTexto}
          hasClear
          width="100%"
        />

        <HStack hAlign="between" vAlign="center" wrap="wrap" gap={3}>
          <Switch
            label="Mostrar solo temas pendientes"
            value={soloPendientes}
            onChange={setSoloPendientes}
            size="sm"
          />
          <HStack gap={2} vAlign="center">
            <Text type="supporting" color="secondary">
              Marca casillas para registrar temas que ya dominas
            </Text>
            {modulos.length > 1 && (
              <Button
                label={todosAbiertos ? 'Contraer módulos' : 'Expandir módulos'}
                variant="ghost"
                size="sm"
                onClick={alternarTodos}
              />
            )}
          </HStack>
        </HStack>
      </VStack>

      <Divider />

      {modulosVisibles.length === 0 ? (
        <EmptyState
          title={
            hayFiltroTexto
              ? `No hay temas en esta ruta que coincidan con «${filtroDiferido.trim()}»`
              : 'No quedan temas pendientes en esta ruta'
          }
          description={
            hayFiltroTexto
              ? 'Prueba otra palabra o limpia el filtro.'
              : 'Ya completaste todos los temas. Desactiva el filtro si quieres repasar el temario completo.'
          }
          actions={
            <Button
              label="Mostrar todos los temas"
              variant="secondary"
              onClick={() => {
                setSoloPendientes(false);
                setFiltroTexto('');
              }}
            />
          }
        />
      ) : (
        <VStack gap={4}>
          {modulosVisibles.map(({modulo, indiceOriginal, temasFiltrados}, pos) => {
            const idsTemas = modulo.temas.map((t) => t.id);
            const avModulo = avanceDeTemas(estado, idsTemas);
            const completo = avModulo.total > 0 && avModulo.completados === avModulo.total;
            const minutosModulo = modulo.temas.reduce(
              (n, t) => n + (t.minutosEstimados ?? 0),
              0,
            );
            const estaAbierto = hayFiltroTexto ? true : abiertos[modulo.id] !== false;

            return (
              <VStack key={modulo.id} gap={3}>
                <Collapsible
                  isOpen={estaAbierto}
                  onOpenChange={(nuevo) =>
                    setAbiertos((prev) => ({...prev, [modulo.id]: nuevo}))
                  }
                  trigger={
                    <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2} width="100%">
                      <Heading level={2} id={modulo.id}>
                        {indiceOriginal + 1}. {modulo.nombre}
                      </Heading>
                      <HStack gap={2} vAlign="center">
                        <StatusDot
                          variant={
                            completo
                              ? 'success'
                              : avModulo.completados > 0
                                ? 'accent'
                                : 'neutral'
                          }
                          label={
                            completo
                              ? 'Módulo completado'
                              : `${avModulo.completados} de ${avModulo.total} completados`
                          }
                        />
                        <Text type="supporting" color="secondary" hasTabularNumbers>
                          {avModulo.completados}/{avModulo.total}
                          {minutosModulo > 0 ? ` · ≈ ${formatearDuracion(minutosModulo)}` : ''}
                        </Text>
                      </HStack>
                    </HStack>
                  }
                >
                  <VStack gap={3}>
                    <Text color="secondary" textWrap="pretty">
                      {modulo.descripcion}
                    </Text>
                    <AvanceTemas
                      label={`Avance en ${modulo.nombre}`}
                      temaIds={idsTemas}
                      variante="neutral"
                    />
                    <ListaTemasModulo temas={temasFiltrados} />
                  </VStack>
                </Collapsible>
                {pos < modulosVisibles.length - 1 && <Divider />}
              </VStack>
            );
          })}
        </VStack>
      )}
    </VStack>
  );
}

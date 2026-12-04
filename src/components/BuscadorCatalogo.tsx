// Buscador interactivo en cliente sobre el índice serializado en build.
// Usa useDeferredValue para mantener la escritura fluida en catálogos grandes.
'use client';

import {useDeferredValue, useEffect, useMemo, useState} from 'react';
import {TextInput} from '@astryxdesign/core/TextInput';
import {TabList, Tab} from '@astryxdesign/core/TabList';
import {List, ListItem} from '@astryxdesign/core/List';
import {Text} from '@astryxdesign/core/Text';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Badge} from '@astryxdesign/core/Badge';
import {Button} from '@astryxdesign/core/Button';
import {EmptyState} from '@astryxdesign/core/EmptyState';
import {StatusDot} from '@astryxdesign/core/StatusDot';
import {useAnnounce} from '@astryxdesign/core/hooks';
import {
  buscarEnIndice,
  prepararIndice,
  type IndiceBusqueda,
} from '@/content/busqueda';
import {useProgreso} from '@/progress/ProgressContext';

const RESULTADOS_POR_PAGINA = 20;

const SUGERENCIAS = [
  'backpropagation',
  'Transformer',
  'RAG',
  'scikit-learn',
  'Git',
  'Docker',
  'Raft',
  'OWASP',
] as const;

type FiltroTipo = 'todos' | 'tema' | 'recurso';

export function BuscadorCatalogo({
  indice,
  totalTemas,
  totalRutas,
}: {
  indice: IndiceBusqueda;
  totalTemas: number;
  totalRutas: number;
}) {
  const [consulta, setConsulta] = useState('');
  const [filtro, setFiltro] = useState<FiltroTipo>('todos');
  const [limite, setLimite] = useState(RESULTADOS_POR_PAGINA);
  const consultaDiferida = useDeferredValue(consulta);
  const {temaCompletado} = useProgreso();
  const announce = useAnnounce({hasReplace: true});

  const indicePreparado = useMemo(() => prepararIndice(indice), [indice]);

  const resultadosTodos = useMemo(
    () => buscarEnIndice(indicePreparado, consultaDiferida),
    [indicePreparado, consultaDiferida],
  );

  const resultadosTemas = useMemo(
    () => resultadosTodos.filter((r) => r.doc.tipo === 'tema'),
    [resultadosTodos],
  );

  const resultadosRecursos = useMemo(
    () => resultadosTodos.filter((r) => r.doc.tipo === 'recurso'),
    [resultadosTodos],
  );

  const resultadosFiltrados =
    filtro === 'tema'
      ? resultadosTemas
      : filtro === 'recurso'
        ? resultadosRecursos
        : resultadosTodos;

  const visibles = resultadosFiltrados.slice(0, limite);
  const tieneConsulta = consultaDiferida.trim().length > 0;

  useEffect(() => {
    if (!tieneConsulta) return;
    const temporizador = window.setTimeout(() => {
      announce(
        resultadosFiltrados.length === 0
          ? `Sin coincidencias para ${consultaDiferida.trim()}.`
          : `${resultadosFiltrados.length} ${resultadosFiltrados.length === 1 ? 'resultado' : 'resultados'} encontrados.`,
      );
    }, 400);
    return () => window.clearTimeout(temporizador);
  }, [announce, consultaDiferida, resultadosFiltrados.length, tieneConsulta]);

  const actualizarConsulta = (nuevoValor: string) => {
    setConsulta(nuevoValor);
    setLimite(RESULTADOS_POR_PAGINA);
  };

  const cambiarFiltro = (nuevoFiltro: string) => {
    setFiltro(nuevoFiltro as FiltroTipo);
    setLimite(RESULTADOS_POR_PAGINA);
  };

  return (
    <VStack gap={5}>
      <TextInput
        type="search"
        label="Buscar temas, conceptos o recursos"
        description={`Índice local con ${totalTemas} temas en ${totalRutas} ${totalRutas === 1 ? 'ruta' : 'rutas'} y sus recursos verificados.`}
        placeholder="Ej. gradiente, atención, pruebas unitarias, Stanford…"
        startIcon="search"
        value={consulta}
        onChange={actualizarConsulta}
        hasClear
        width="100%"
        enterKeyHint="search"
        inputMode="search"
        hasAutoFocus
      />

      {!tieneConsulta ? (
        <VStack gap={3}>
          <Text type="supporting" color="secondary">
            Prueba con alguno de estos términos frecuentes:
          </Text>
          <HStack gap={2} wrap="wrap">
            {SUGERENCIAS.map((termino) => (
              <Button
                key={termino}
                label={termino}
                variant="secondary"
                size="sm"
                onClick={() => actualizarConsulta(termino)}
              />
            ))}
          </HStack>
        </VStack>
      ) : (
        <VStack gap={4}>
          <TabList value={filtro} onChange={cambiarFiltro} hasDivider>
            <Tab value="todos" label={`Todos (${resultadosTodos.length})`} />
            <Tab value="tema" label={`Temas (${resultadosTemas.length})`} />
            <Tab value="recurso" label={`Recursos (${resultadosRecursos.length})`} />
          </TabList>

          <Text type="supporting" color="secondary">
            {resultadosFiltrados.length === 0
              ? `Sin coincidencias para «${consultaDiferida.trim()}».`
              : `${resultadosFiltrados.length} ${resultadosFiltrados.length === 1 ? 'resultado' : 'resultados'} para «${consultaDiferida.trim()}».`}
          </Text>

          {resultadosFiltrados.length === 0 ? (
            <EmptyState
              title="No encontramos resultados con esa búsqueda"
              description="Intenta con menos palabras, otro sinónimo o cambia de pestaña entre temas y recursos."
              actions={
                <Button
                  label="Limpiar búsqueda"
                  variant="secondary"
                  onClick={() => {
                    actualizarConsulta('');
                    setFiltro('todos');
                  }}
                />
              }
            />
          ) : (
            <VStack gap={4}>
              <List hasDividers edge="outset">
                {visibles.map(({doc, fragmento}) => {
                  const temaId = doc.tipo === 'tema' ? doc.id.slice('tema:'.length) : null;
                  const completado = temaId ? temaCompletado(temaId) : false;

                  return (
                    <ListItem
                      key={doc.id}
                      itemKey={doc.id}
                      href={doc.href}
                      label={
                        <HStack gap={2} vAlign="center" wrap="wrap">
                          <Text weight="medium">{doc.titulo}</Text>
                          <Badge
                            variant={doc.tipo === 'tema' ? 'info' : 'neutral'}
                            label={doc.tipo === 'tema' ? 'Tema' : 'Recurso'}
                          />
                        </HStack>
                      }
                      description={
                        <VStack gap={1}>
                          {doc.ubicacion && (
                            <Text type="supporting" color="secondary">
                              {doc.ubicacion}
                            </Text>
                          )}
                          {fragmento && (
                            <Text type="supporting" textWrap="pretty">
                              {fragmento}
                            </Text>
                          )}
                        </VStack>
                      }
                      endContent={
                        completado ? (
                          <HStack gap={1.5} vAlign="center">
                            <StatusDot variant="success" label="Completado" />
                            <Text type="supporting" color="secondary">
                              Completado
                            </Text>
                          </HStack>
                        ) : (
                          <Text type="supporting" color="secondary">
                            {doc.tipo === 'tema' ? 'Abrir tema' : 'Ver en tema'}
                          </Text>
                        )
                      }
                    />
                  );
                })}
              </List>

              {visibles.length < resultadosFiltrados.length && (
                <HStack hAlign="center">
                  <Button
                    label={`Mostrar más (${resultadosFiltrados.length - visibles.length} restantes)`}
                    variant="secondary"
                    onClick={() => setLimite((actual) => actual + RESULTADOS_POR_PAGINA)}
                  />
                </HStack>
              )}
            </VStack>
          )}
        </VStack>
      )}
    </VStack>
  );
}

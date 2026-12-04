// Biblioteca facetada de recursos de profundización (/recursos).
// Filtra 100% en cliente sobre la lista deduplicada y serializada en build,
// combinando búsqueda por texto (useDeferredValue) y facetas con ToggleButton.
'use client';

import {useDeferredValue, useEffect, useMemo, useState} from 'react';
import {TextInput} from '@astryxdesign/core/TextInput';
import {ToggleButton} from '@astryxdesign/core/ToggleButton';
import {Button} from '@astryxdesign/core/Button';
import {List, ListItem} from '@astryxdesign/core/List';
import {Link} from '@astryxdesign/core/Link';
import {Text} from '@astryxdesign/core/Text';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Divider} from '@astryxdesign/core/Divider';
import {Badge} from '@astryxdesign/core/Badge';
import {StatusDot} from '@astryxdesign/core/StatusDot';
import {EmptyState} from '@astryxdesign/core/EmptyState';
import {useAnnounce} from '@astryxdesign/core/hooks';
import {
  IDIOMA_ETIQUETAS,
  VERIFICACION_ETIQUETAS,
  filtrarBiblioteca,
  seleccionVacia,
  type EntradaBiblioteca,
  type FacetId,
  type GrupoFiltro,
  type SeleccionFiltros,
} from '@/content/recursos';
import type {RecursoAccess, RecursoKind, RecursoRole} from '@/content/schema';
import {pluralizar} from '@/content/formato';

const RECURSOS_POR_PAGINA = 25;
const MAX_APARICIONES_VISIBLES = 3;

export interface EtiquetasBiblioteca {
  kinds: Record<RecursoKind, string>;
  accesos: Record<RecursoAccess, string>;
  roles: Record<RecursoRole, string>;
}

function resolverEtiquetaOpcion(
  facet: FacetId,
  valor: string,
  etiquetaDatos: string | undefined,
  etiquetas: EtiquetasBiblioteca,
): string {
  if (etiquetaDatos) return etiquetaDatos;
  if (facet === 'kinds') return etiquetas.kinds[valor as RecursoKind] ?? valor;
  if (facet === 'accesos') return etiquetas.accesos[valor as RecursoAccess] ?? valor;
  if (facet === 'roles') return etiquetas.roles[valor as RecursoRole] ?? valor;
  if (facet === 'idiomas') {
    return IDIOMA_ETIQUETAS[valor as keyof typeof IDIOMA_ETIQUETAS] ?? valor;
  }
  return valor;
}

function varianteDotVerificacion(
  estado: EntradaBiblioteca['verificacion'],
): 'success' | 'accent' | 'warning' {
  if (estado === 'verified') return 'success';
  if (estado === 'partial') return 'accent';
  return 'warning';
}

export function BibliotecaRecursos({
  biblioteca,
  grupos,
  etiquetas,
}: {
  biblioteca: EntradaBiblioteca[];
  grupos: GrupoFiltro[];
  etiquetas: EtiquetasBiblioteca;
}) {
  const [texto, setTexto] = useState('');
  const [seleccion, setSeleccion] = useState<SeleccionFiltros>(() => seleccionVacia());
  const [limite, setLimite] = useState(RECURSOS_POR_PAGINA);
  const textoDiferido = useDeferredValue(texto);
  const announce = useAnnounce({hasReplace: true});

  const filtrados = useMemo(
    () => filtrarBiblioteca(biblioteca, seleccion, textoDiferido),
    [biblioteca, seleccion, textoDiferido],
  );

  const filtrosActivos = useMemo(() => {
    const totalFacetas = Object.values(seleccion).reduce((n, lista) => n + lista.length, 0);
    return totalFacetas + (textoDiferido.trim().length > 0 ? 1 : 0);
  }, [seleccion, textoDiferido]);

  useEffect(() => {
    if (filtrosActivos === 0) return;
    const temporizador = window.setTimeout(() => {
      announce(
        filtrados.length === 0
          ? 'Ningún recurso coincide con los filtros actuales.'
          : `${pluralizar(filtrados.length, 'recurso encontrado', 'recursos encontrados')}.`,
      );
    }, 400);
    return () => window.clearTimeout(temporizador);
  }, [announce, filtrados.length, filtrosActivos]);

  const alternarValor = (facet: FacetId, valor: string, presionado: boolean) => {
    setSeleccion((previa) => {
      const lista = previa[facet];
      const nuevaLista = presionado
        ? lista.includes(valor)
          ? lista
          : [...lista, valor]
        : lista.filter((v) => v !== valor);
      return {...previa, [facet]: nuevaLista};
    });
    setLimite(RECURSOS_POR_PAGINA);
  };

  const limpiarTodo = () => {
    setTexto('');
    setSeleccion(seleccionVacia());
    setLimite(RECURSOS_POR_PAGINA);
  };

  const visibles = filtrados.slice(0, limite);

  return (
    <VStack gap={5}>
      <TextInput
        type="search"
        label="Filtrar recursos por texto"
        description={`Busca por título, universidad, autor, licencia o tema (${pluralizar(biblioteca.length, 'recurso único', 'recursos únicos')} deduplicados por URL).`}
        placeholder="Ej. Stanford, MIT, PyTorch, español, Raft…"
        startIcon="search"
        value={texto}
        onChange={(nuevo) => {
          setTexto(nuevo);
          setLimite(RECURSOS_POR_PAGINA);
        }}
        hasClear
        width="100%"
        enterKeyHint="search"
        inputMode="search"
      />

      <VStack gap={3}>
        {grupos
          .filter((g) => g.opciones.filter((o) => o.conteo > 0).length >= 2)
          .map((grupo) => (
          <VStack key={grupo.id} gap={1.5}>
            <Text type="label" color="secondary">
              {grupo.etiqueta}
            </Text>
            <HStack gap={1.5} wrap="wrap">
              {grupo.opciones.map((opcion) => {
                const seleccionado = seleccion[grupo.id].includes(opcion.valor);
                const etiqueta = resolverEtiquetaOpcion(
                  grupo.id,
                  opcion.valor,
                  opcion.etiqueta,
                  etiquetas,
                );
                return (
                  <ToggleButton
                    key={opcion.valor}
                    size="sm"
                    label={`${etiqueta} (${opcion.conteo})`}
                    isPressed={seleccionado}
                    isDisabled={opcion.conteo === 0 && !seleccionado}
                    onPressedChange={(presionado) =>
                      alternarValor(grupo.id, opcion.valor, presionado)
                    }
                  />
                );
              })}
            </HStack>
          </VStack>
        ))}
      </VStack>

      <Divider />

      <HStack hAlign="between" vAlign="center" wrap="wrap" gap={2}>
        <Text type="supporting" color="secondary">
          Mostrando {visibles.length} de {pluralizar(filtrados.length, 'recurso', 'recursos')}
          {filtrados.length !== biblioteca.length ? ` (${biblioteca.length} en total)` : ''}
        </Text>
        {filtrosActivos > 0 && (
          <Button
            label="Limpiar filtros"
            variant="ghost"
            size="sm"
            onClick={limpiarTodo}
          />
        )}
      </HStack>

      {filtrados.length === 0 ? (
        <EmptyState
          title="Ningún recurso coincide con estos filtros"
          description="Quita alguna faceta o prueba con una búsqueda más amplia."
          actions={
            <Button label="Limpiar filtros" variant="secondary" onClick={limpiarTodo} />
          }
        />
      ) : (
        <VStack gap={4}>
          <List hasDividers edge="outset">
            {visibles.map((entrada) => {
              const metadatos: string[] = [];
              if (entrada.provider) metadatos.push(entrada.provider);
              if (entrada.kind) metadatos.push(etiquetas.kinds[entrada.kind]);
              if (entrada.access) metadatos.push(etiquetas.accesos[entrada.access]);
              if (entrada.idioma) metadatos.push(IDIOMA_ETIQUETAS[entrada.idioma]);
              if (entrada.licencia) metadatos.push(`Licencia: ${entrada.licencia}`);

              const aparicionesVisibles = entrada.apariciones.slice(0, MAX_APARICIONES_VISIBLES);
              const extras = entrada.apariciones.length - aparicionesVisibles.length;

              return (
                <ListItem
                  key={entrada.url}
                  itemKey={entrada.url}
                  label={
                    <Link href={entrada.url} isExternalLink hasUnderline>
                      {entrada.titulo}
                    </Link>
                  }
                  description={
                    <VStack gap={1.5}>
                      {metadatos.length > 0 && (
                        <Text type="supporting" color="secondary">
                          {metadatos.join(' · ')}
                        </Text>
                      )}
                      {entrada.descripcion && (
                        <Text type="supporting" textWrap="pretty">
                          {entrada.descripcion}
                        </Text>
                      )}
                      {entrada.entryPoints && (
                        <Text type="supporting" color="secondary">
                          Por dónde entrar: {entrada.entryPoints}
                        </Text>
                      )}
                      <HStack gap={2} wrap="wrap" vAlign="center">
                        <HStack gap={1.5} vAlign="center">
                          <StatusDot
                            variant={varianteDotVerificacion(entrada.verificacion)}
                            label={VERIFICACION_ETIQUETAS[entrada.verificacion]}
                          />
                          <Text type="supporting" color="secondary">
                            {VERIFICACION_ETIQUETAS[entrada.verificacion]}
                          </Text>
                        </HStack>
                        {entrada.soloEnlace && (
                          <Badge variant="neutral" label="Solo enlace" />
                        )}
                        {entrada.roles.map((rol) => (
                          <Badge key={rol} variant="info" label={etiquetas.roles[rol]} />
                        ))}
                      </HStack>
                      {aparicionesVisibles.length > 0 && (
                        <HStack gap={2} wrap="wrap" vAlign="center">
                          <Text type="supporting" color="secondary">
                            En el temario:
                          </Text>
                          {aparicionesVisibles.map((ap) => (
                            <Link key={ap.temaId} href={`/temas/${ap.temaId}`}>
                              <Text type="supporting">{ap.temaTitulo}</Text>
                            </Link>
                          ))}
                          {extras > 0 && (
                            <Text type="supporting" color="secondary">
                              y {extras} más
                            </Text>
                          )}
                        </HStack>
                      )}
                    </VStack>
                  }
                />
              );
            })}
          </List>

          {visibles.length < filtrados.length && (
            <HStack hAlign="center">
              <Button
                label={`Mostrar más (${filtrados.length - visibles.length} restantes)`}
                variant="secondary"
                onClick={() => setLimite((actual) => actual + RECURSOS_POR_PAGINA)}
              />
            </HStack>
          )}
        </VStack>
      )}
    </VStack>
  );
}

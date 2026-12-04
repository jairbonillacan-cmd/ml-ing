// Lista interactiva de recursos de profundización de un tema con filtro por
// rol cuando el tema combina fuentes de resumen, ejercicios y profundización.
'use client';

import {useMemo, useState} from 'react';
import {TabList, Tab} from '@astryxdesign/core/TabList';
import {List, ListItem} from '@astryxdesign/core/List';
import {Link} from '@astryxdesign/core/Link';
import {Badge} from '@astryxdesign/core/Badge';
import {StatusDot} from '@astryxdesign/core/StatusDot';
import {Text} from '@astryxdesign/core/Text';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import type {RecursoRole} from '@/content/schema';

export interface RecursoVista {
  url: string;
  titulo: string;
  detalles: string[];
  descripcion?: string;
  entryPoints?: string;
  notes?: string;
  roles: RecursoRole[];
  rolesEtiquetas: string[];
  verifVariante: 'success' | 'accent' | 'warning';
  verifEtiqueta: string;
  soloEnlace: boolean;
  idiomaEtiqueta?: string;
}

const ETIQUETA_ROL: Record<RecursoRole, string> = {
  summary: 'Fuente del resumen',
  practice: 'Ejercicios',
  depth: 'Profundizar',
};

export function RecursosTemaInteractivos({recursos}: {recursos: RecursoVista[]}) {
  const [rolActivo, setRolActivo] = useState<'todos' | RecursoRole>('todos');

  const rolesQueFiltran = useMemo(() => {
    const orden: RecursoRole[] = ['summary', 'practice', 'depth'];
    return orden.filter((r) => {
      const n = recursos.filter((rec) => rec.roles.includes(r)).length;
      return n > 0 && n < recursos.length;
    });
  }, [recursos]);

  const visibles = useMemo(() => {
    if (rolActivo === 'todos') return recursos;
    return recursos.filter((r) => r.roles.includes(rolActivo));
  }, [recursos, rolActivo]);

  return (
    <VStack gap={3}>
      {rolesQueFiltran.length >= 1 && (
        <TabList
          value={rolActivo}
          onChange={(v) => setRolActivo(v as 'todos' | RecursoRole)}
          size="sm"
          hasDivider
        >
          <Tab value="todos" label={`Todos (${recursos.length})`} />
          {rolesQueFiltran.map((rol) => (
            <Tab
              key={rol}
              value={rol}
              label={`${ETIQUETA_ROL[rol]} (${recursos.filter((r) => r.roles.includes(rol)).length})`}
            />
          ))}
        </TabList>
      )}

      <List hasDividers edge="outset">
        {visibles.map((recurso) => (
          <ListItem
            key={recurso.url}
            itemKey={recurso.url}
            label={
              <Link href={recurso.url} isExternalLink hasUnderline>
                {recurso.titulo}
              </Link>
            }
            description={
              <VStack gap={1.5}>
                {recurso.detalles.length > 0 && (
                  <Text type="supporting" color="secondary">
                    {recurso.detalles.join(' · ')}
                  </Text>
                )}
                {recurso.descripcion && (
                  <Text type="supporting" textWrap="pretty">
                    {recurso.descripcion}
                  </Text>
                )}
                {recurso.entryPoints && (
                  <Text type="supporting" color="secondary">
                    Por dónde entrar: {recurso.entryPoints}
                  </Text>
                )}
                {recurso.notes && (
                  <Text type="supporting" color="secondary">
                    Nota: {recurso.notes}
                  </Text>
                )}
                <HStack gap={2} wrap="wrap" vAlign="center">
                  <HStack gap={1.5} vAlign="center">
                    <StatusDot variant={recurso.verifVariante} label={recurso.verifEtiqueta} />
                    <Text type="supporting" color="secondary">
                      {recurso.verifEtiqueta}
                    </Text>
                  </HStack>
                  {recurso.rolesEtiquetas.map((et) => (
                    <Badge key={et} variant="info" label={et} />
                  ))}
                  {recurso.soloEnlace && (
                    <Badge variant="neutral" label="Solo enlace (sin licencia para copiar)" />
                  )}
                  {recurso.idiomaEtiqueta && (
                    <Badge variant="neutral" label={recurso.idiomaEtiqueta} />
                  )}
                </HStack>
              </VStack>
            }
          />
        ))}
      </List>
    </VStack>
  );
}

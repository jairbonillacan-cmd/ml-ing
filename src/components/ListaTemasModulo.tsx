// Lista de temas de un módulo, con su estado de completado en vivo.
// Usa StatusDot + Text en lugar de badges sólidos repetidos en cada fila.
'use client';

import {List, ListItem} from '@astryxdesign/core/List';
import {Text} from '@astryxdesign/core/Text';
import {HStack} from '@astryxdesign/core/Layout';
import {StatusDot} from '@astryxdesign/core/StatusDot';
import {useProgreso} from '@/progress/ProgressContext';
import {formatearDuracion} from '@/content/formato';

export interface TemaResumen {
  id: string;
  titulo: string;
  minutosEstimados?: number;
}

export function ListaTemasModulo({temas}: {temas: TemaResumen[]}) {
  const {temaCompletado} = useProgreso();

  return (
    <List hasDividers edge="outset">
      {temas.map((tema) => {
        const completado = temaCompletado(tema.id);
        return (
          <ListItem
            key={tema.id}
            itemKey={tema.id}
            href={`/temas/${tema.id}`}
            label={<Text weight="medium">{tema.titulo}</Text>}
            description={
              <Text type="supporting" color="secondary">
                {tema.minutosEstimados
                  ? `≈ ${formatearDuracion(tema.minutosEstimados)} de estudio`
                  : 'Tema de estudio'}
              </Text>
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
                  Ver tema
                </Text>
              )
            }
          />
        );
      })}
    </List>
  );
}

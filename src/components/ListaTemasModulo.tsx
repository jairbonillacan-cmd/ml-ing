// Lista interactiva de temas de un módulo: permite marcar/desmarcar temas
// directo desde el temario (con CheckboxInput + Toast con Deshacer) sin
// anidar controles interactivos dentro de un enlace, e indica si el tema tiene
// apuntes personales guardados.
'use client';

import {List, ListItem} from '@astryxdesign/core/List';
import {CheckboxInput} from '@astryxdesign/core/CheckboxInput';
import {Link} from '@astryxdesign/core/Link';
import {Button} from '@astryxdesign/core/Button';
import {Badge} from '@astryxdesign/core/Badge';
import {Text} from '@astryxdesign/core/Text';
import {HStack} from '@astryxdesign/core/Layout';
import {useToast} from '@astryxdesign/core/Toast';
import {useProgreso} from '@/progress/ProgressContext';
import {useEstudio} from '@/progress/StudyContext';
import {formatearDuracion} from '@/content/formato';

export interface TemaResumen {
  id: string;
  titulo: string;
  minutosEstimados?: number;
}

export function ListaTemasModulo({temas}: {temas: TemaResumen[]}) {
  const {temaCompletado, alternarTema} = useProgreso();
  const {notaDeTema} = useEstudio();
  const toast = useToast();

  const alAlternar = (tema: TemaResumen, nuevoValor: boolean) => {
    alternarTema(tema.id);
    const cerrar = toast({
      body: nuevoValor
        ? `Completado: ${tema.titulo}`
        : `Pendiente de nuevo: ${tema.titulo}`,
      uniqueID: `tema-estado-${tema.id}`,
      endContent: (
        <Button
          label="Deshacer"
          variant="ghost"
          size="sm"
          onClick={() => {
            alternarTema(tema.id);
            cerrar();
          }}
        />
      ),
    });
  };

  return (
    <List hasDividers edge="outset">
      {temas.map((tema) => {
        const completado = temaCompletado(tema.id);
        const tieneNotas = notaDeTema(tema.id).trim().length > 0;
        return (
          <ListItem
            key={tema.id}
            itemKey={tema.id}
            align="center"
            startContent={
              <CheckboxInput
                label={`Marcar «${tema.titulo}» como completado`}
                isLabelHidden
                value={completado}
                onChange={(nuevo) => alAlternar(tema, nuevo)}
                size="sm"
              />
            }
            label={
              <HStack gap={2} vAlign="center" wrap="wrap">
                <Link href={`/temas/${tema.id}`}>
                  <Text
                    weight="medium"
                    hasStrikethrough={completado}
                    color={completado ? 'secondary' : 'primary'}
                  >
                    {tema.titulo}
                  </Text>
                </Link>
                {tieneNotas && <Badge variant="info" label="Notas" />}
              </HStack>
            }
            description={
              <Text type="supporting" color="secondary">
                {tema.minutosEstimados
                  ? `≈ ${formatearDuracion(tema.minutosEstimados)} de estudio`
                  : 'Tema de estudio'}
              </Text>
            }
            endContent={
              <Button
                label={completado ? 'Repasar' : 'Estudiar'}
                variant={completado ? 'ghost' : 'secondary'}
                size="sm"
                href={`/temas/${tema.id}`}
              />
            }
          />
        );
      })}
    </List>
  );
}

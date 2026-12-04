// Cuaderno de notas personales por tema: guardado automático local en
// localStorage (ml-ing.study.v1). Puede mostrarse abierto por defecto (dentro
// de la pestaña Práctica y notas) o dentro de un bloque Collapsible.
'use client';

import {Collapsible} from '@astryxdesign/core/Collapsible';
import {TextArea} from '@astryxdesign/core/TextArea';
import {Button} from '@astryxdesign/core/Button';
import {Badge} from '@astryxdesign/core/Badge';
import {Text} from '@astryxdesign/core/Text';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {useEstudio} from '@/progress/StudyContext';

export function NotasPersonalesTema({
  temaId,
  siempreAbierto = false,
}: {
  temaId: string;
  siempreAbierto?: boolean;
}) {
  const {notaDeTema, guardarNota} = useEstudio();
  const texto = notaDeTema(temaId);
  const tieneContenido = texto.trim().length > 0;

  const cuerpo = (
    <VStack gap={2}>
      <TextArea
        label="Apuntes personales para este tema"
        description="Anota dudas, comandos útiles o enlaces a tu propio notebook. Se guardan al instante solo en este navegador."
        placeholder="Ej. Recordar normalizar los datos antes de entrenar el modelo…"
        rows={4}
        value={texto}
        onChange={(nuevo) => guardarNota(temaId, nuevo)}
        width="100%"
      />
      {tieneContenido && (
        <HStack hAlign="between" vAlign="center">
          <Text type="supporting" color="secondary" hasTabularNumbers>
            {texto.length} caracteres · guardado localmente
          </Text>
          <Button
            label="Borrar nota"
            variant="ghost"
            size="sm"
            onClick={() => guardarNota(temaId, '')}
          />
        </HStack>
      )}
    </VStack>
  );

  if (siempreAbierto) {
    return cuerpo;
  }

  return (
    <Collapsible
      defaultIsOpen={tieneContenido}
      trigger={
        <HStack gap={2} vAlign="center">
          <Text weight="medium">Tus notas de estudio</Text>
          {tieneContenido && <Badge variant="info" label="Con notas" />}
        </HStack>
      }
    >
      {cuerpo}
    </Collapsible>
  );
}

// Botón "Marcar como completado" de un tema con confirmación Toast y botón
// "Deshacer" instantáneo. Mantiene la región aria-live del provider.
'use client';

import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {useToast} from '@astryxdesign/core/Toast';
import {useProgreso} from '@/progress/ProgressContext';

export function BotonTemaCompletado({
  temaId,
  tituloTema,
}: {
  temaId: string;
  tituloTema?: string;
}) {
  const {alternarTema, temaCompletado} = useProgreso();
  const toast = useToast();
  const completado = temaCompletado(temaId);

  const alHacerClic = () => {
    const nuevoEstado = !completado;
    alternarTema(temaId);
    const cerrar = toast({
      body: nuevoEstado
        ? tituloTema
          ? `Completado: ${tituloTema}`
          : 'Tema marcado como completado'
        : 'Tema movido de vuelta a pendiente',
      uniqueID: `tema-estado-${temaId}`,
      endContent: (
        <Button
          label="Deshacer"
          variant="ghost"
          size="sm"
          onClick={() => {
            alternarTema(temaId);
            cerrar();
          }}
        />
      ),
    });
  };

  return (
    <Button
      label={completado ? 'Completado · toca para desmarcar' : 'Marcar como completado'}
      variant={completado ? 'secondary' : 'primary'}
      icon={completado ? <Icon icon="check" size="sm" /> : undefined}
      onClick={alHacerClic}
    />
  );
}

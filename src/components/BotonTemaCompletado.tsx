// Botón "Marcar como completado" de un tema. El estado se comunica con la
// etiqueta (Button de Astryx no reenvía aria-pressed) y el cambio se anuncia
// por la región aria-live única del provider.
'use client';

import {Button} from '@astryxdesign/core/Button';
import {useProgreso} from '@/progress/ProgressContext';

export function BotonTemaCompletado({temaId}: {temaId: string}) {
  const {alternarTema, temaCompletado} = useProgreso();
  const completado = temaCompletado(temaId);

  return (
    <Button
      label={completado ? 'Completado · toca para desmarcar' : 'Marcar como completado'}
      variant={completado ? 'secondary' : 'primary'}
      onClick={() => alternarTema(temaId)}
    />
  );
}

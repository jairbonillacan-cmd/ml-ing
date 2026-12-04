// Proveedor de progreso (client): carga desde localStorage al montar,
// persiste en cada cambio y sincroniza entre pestañas vía el evento `storage`.
// Mientras `progress` es null, la UI muestra valores neutros (0) — mismo render
// que el servidor, sin divergencia de hidratación.
'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  alternarTemaCompletado,
  combinarProgreso,
  esTemaCompletado,
  parsearProgreso,
  progresoVacio,
  type ProgressState,
} from './model';
import {
  CLAVE_ALMACENAMIENTO,
  borrarProgreso,
  cargarProgreso,
  guardarProgreso,
} from './storage';
import {VisuallyHidden} from '@astryxdesign/core/VisuallyHidden';

interface AccionAnuncio {
  mensaje: string;
  /** Cambia en cada anuncio para que aria-live repita aunque se repita texto. */
  secuencia: number;
}

interface ValorContextoProgreso {
  /** null mientras se carga desde localStorage. */
  progress: ProgressState | null;
  isReady: boolean;
  alternarTema(temaId: string): void;
  temaCompletado(temaId: string): boolean;
  importarProgreso(importado: ProgressState, modo?: 'combinar' | 'reemplazar'): number;
  reiniciarProgreso(): void;
  /** Última acción para una única región aria-live="polite" global. */
  anuncio: AccionAnuncio | null;
}

const SIMBOLO_CONTEXTO_PROGRESO = Symbol.for('ml-ing.ProgressContext.v1');
const globalProgreso = globalThis as Record<
  symbol,
  ReturnType<typeof createContext<ValorContextoProgreso | null>> | undefined
>;
const ContextoProgreso =
  globalProgreso[SIMBOLO_CONTEXTO_PROGRESO] ??
  (globalProgreso[SIMBOLO_CONTEXTO_PROGRESO] =
    createContext<ValorContextoProgreso | null>(null));

export function ProgressProvider({children}: {children: ReactNode}) {
  const [progress, setProgress] = useState<ProgressState | null>(null);
  const [anuncio, setAnuncio] = useState<AccionAnuncio | null>(null);
  const isReady = progress !== null;
  const secuenciaRef = useRef(0);

  const publicarAnuncio = useCallback((mensaje: string) => {
    secuenciaRef.current += 1;
    // Sufijo no audible alterno para que VoiceOver anuncie incluso mensajes repetidos.
    const texto = secuenciaRef.current % 2 === 0 ? `${mensaje}\u00A0` : mensaje;
    setAnuncio({mensaje: texto, secuencia: secuenciaRef.current});
  }, []);

  // Carga única al montar (solo cliente) y sincronización entre pestañas.
  useEffect(() => {
    setProgress(cargarProgreso() ?? progresoVacio());

    const alCambiarStorage = (evento: StorageEvent) => {
      if (evento.key !== CLAVE_ALMACENAMIENTO) return;
      if (!evento.newValue) {
        setProgress(progresoVacio());
        return;
      }
      try {
        const parseado = parsearProgreso(JSON.parse(evento.newValue) as unknown);
        setProgress(parseado ?? progresoVacio());
      } catch {
        setProgress(progresoVacio());
      }
    };
    window.addEventListener('storage', alCambiarStorage);
    return () => window.removeEventListener('storage', alCambiarStorage);
  }, []);

  // Persistencia en cada cambio posterior a la carga inicial.
  useEffect(() => {
    if (progress !== null) {
      guardarProgreso(progress);
    }
  }, [progress]);

  const alternarTema = useCallback(
    (temaId: string) => {
      setProgress((previa) => {
        const base = previa ?? progresoVacio();
        const yaCompletado = esTemaCompletado(base, temaId);
        publicarAnuncio(
          yaCompletado
            ? 'Tema desmarcado: ya no está completado.'
            : 'Tema marcado como completado.',
        );
        return alternarTemaCompletado(base, temaId, new Date().toISOString());
      });
    },
    [publicarAnuncio],
  );

  const importarProgreso = useCallback(
    (importado: ProgressState, modo: 'combinar' | 'reemplazar' = 'combinar'): number => {
      let totalFinal = 0;
      const ahora = new Date().toISOString();
      setProgress((previa) => {
        const base = previa ?? progresoVacio();
        const siguiente =
          modo === 'reemplazar'
            ? {...importado, updatedAt: ahora}
            : combinarProgreso(base, importado, ahora);
        totalFinal = Object.keys(siguiente.completados).length;
        return siguiente;
      });
      publicarAnuncio('Progreso importado correctamente.');
      return totalFinal;
    },
    [publicarAnuncio],
  );

  const reiniciarProgreso = useCallback(() => {
    borrarProgreso();
    setProgress(progresoVacio());
    publicarAnuncio('Progreso local reiniciado.');
  }, [publicarAnuncio]);

  const temaCompletado = useCallback(
    (temaId: string) => (progress === null ? false : esTemaCompletado(progress, temaId)),
    [progress],
  );

  const valor = useMemo<ValorContextoProgreso>(
    () => ({
      progress,
      isReady,
      alternarTema,
      temaCompletado,
      importarProgreso,
      reiniciarProgreso,
      anuncio,
    }),
    [progress, isReady, alternarTema, temaCompletado, importarProgreso, reiniciarProgreso, anuncio],
  );

  return <ContextoProgreso.Provider value={valor}>{children}</ContextoProgreso.Provider>;
}

export function useProgreso(): ValorContextoProgreso {
  const contexto = useContext(ContextoProgreso);
  if (!contexto) {
    throw new Error('useProgreso debe usarse dentro de <ProgressProvider>.');
  }
  return contexto;
}

/** Región viva única para anunciar cambios de progreso a lectores de pantalla. */
export function AnuncioProgreso() {
  const {anuncio} = useProgreso();
  return (
    <VisuallyHidden as="div" role="status" aria-live="polite">
      {anuncio?.mensaje ?? ''}
    </VisuallyHidden>
  );
}

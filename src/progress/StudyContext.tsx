// Proveedor local para el espacio de estudio interactivo: pasos/criterios de
// práctica, ideas dominadas en repaso activo y notas personales por tema.
'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  actualizarNotaTema,
  alternarIdeaDominada,
  alternarPasoPractica,
  estudioVacio,
  parsearEstudio,
  serializarEstudio,
  type StudyState,
} from './estudio';

export const CLAVE_ESTUDIO = 'ml-ing.study.v1';

interface ValorContextoEstudio {
  study: StudyState;
  alternarPaso(temaId: string, clavePaso: string): void;
  pasoMarcado(temaId: string, clavePaso: string): boolean;
  alternarIdea(temaId: string, indice: number): void;
  ideaDominada(temaId: string, indice: number): boolean;
  guardarNota(temaId: string, texto: string): void;
  notaDeTema(temaId: string): string;
  reiniciarEstudio(): void;
}

const SIMBOLO_ESTUDIO = Symbol.for('ml-ing.StudyContext.v1');
const globalEstudio = globalThis as Record<
  symbol,
  ReturnType<typeof createContext<ValorContextoEstudio | null>> | undefined
>;
const ContextoEstudio =
  globalEstudio[SIMBOLO_ESTUDIO] ??
  (globalEstudio[SIMBOLO_ESTUDIO] = createContext<ValorContextoEstudio | null>(null));

function cargarEstudioLocal(): StudyState {
  try {
    const bruto = window.localStorage.getItem(CLAVE_ESTUDIO);
    if (!bruto) return estudioVacio();
    return parsearEstudio(JSON.parse(bruto) as unknown) ?? estudioVacio();
  } catch {
    return estudioVacio();
  }
}

function persistirEstudioLocal(estado: StudyState) {
  try {
    window.localStorage.setItem(CLAVE_ESTUDIO, serializarEstudio(estado));
  } catch {
    // Cuota llena / storage bloqueado.
  }
}

export function StudyProvider({children}: {children: ReactNode}) {
  const [study, setStudy] = useState<StudyState>(() => estudioVacio());
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    setStudy(cargarEstudioLocal());
    setCargado(true);

    const alCambiarStorage = (evento: StorageEvent) => {
      if (evento.key !== CLAVE_ESTUDIO) return;
      if (!evento.newValue) {
        setStudy(estudioVacio());
        return;
      }
      try {
        setStudy(parsearEstudio(JSON.parse(evento.newValue) as unknown) ?? estudioVacio());
      } catch {
        setStudy(estudioVacio());
      }
    };
    window.addEventListener('storage', alCambiarStorage);
    return () => window.removeEventListener('storage', alCambiarStorage);
  }, []);

  useEffect(() => {
    if (cargado) {
      persistirEstudioLocal(study);
    }
  }, [study, cargado]);

  const alternarPaso = useCallback((temaId: string, clavePaso: string) => {
    setStudy((prev) => alternarPasoPractica(prev, temaId, clavePaso, new Date().toISOString()));
  }, []);

  const pasoMarcado = useCallback(
    (temaId: string, clavePaso: string) =>
      (study.pasosMarcados[temaId] ?? []).includes(clavePaso),
    [study.pasosMarcados],
  );

  const alternarIdea = useCallback((temaId: string, indice: number) => {
    setStudy((prev) => alternarIdeaDominada(prev, temaId, indice, new Date().toISOString()));
  }, []);

  const ideaDominada = useCallback(
    (temaId: string, indice: number) => (study.ideasDominadas[temaId] ?? []).includes(indice),
    [study.ideasDominadas],
  );

  const guardarNota = useCallback((temaId: string, texto: string) => {
    setStudy((prev) => actualizarNotaTema(prev, temaId, texto, new Date().toISOString()));
  }, []);

  const notaDeTema = useCallback(
    (temaId: string) => study.notas[temaId] ?? '',
    [study.notas],
  );

  const reiniciarEstudio = useCallback(() => {
    try {
      window.localStorage.removeItem(CLAVE_ESTUDIO);
    } catch {
      // Storage bloqueado.
    }
    setStudy(estudioVacio());
  }, []);

  const valor = useMemo<ValorContextoEstudio>(
    () => ({
      study,
      alternarPaso,
      pasoMarcado,
      alternarIdea,
      ideaDominada,
      guardarNota,
      notaDeTema,
      reiniciarEstudio,
    }),
    [
      study,
      alternarPaso,
      pasoMarcado,
      alternarIdea,
      ideaDominada,
      guardarNota,
      notaDeTema,
      reiniciarEstudio,
    ],
  );

  return <ContextoEstudio.Provider value={valor}>{children}</ContextoEstudio.Provider>;
}

const DEFECTO_ESTUDIO: ValorContextoEstudio = {
  study: estudioVacio(),
  alternarPaso() {},
  pasoMarcado: () => false,
  alternarIdea() {},
  ideaDominada: () => false,
  guardarNota() {},
  notaDeTema: () => '',
  reiniciarEstudio() {},
};

export function useEstudio(): ValorContextoEstudio {
  return useContext(ContextoEstudio) ?? DEFECTO_ESTUDIO;
}

// Proveedor React para el motor socrático (localStorage `ml-ing.socratic.v1`),
// con singleton por Symbol.for ante HMR de webpack y sincronización entre pestañas.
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
  cambiarObjetivoDominio,
  evaluarRespuestaSocratica,
  importarMapaAsciiATema,
  parsearSocratico,
  registrarDiagnosticoTema,
  registrarEvaluacionFinal,
  serializarSocratico,
  socraticoVacio,
  type NivelDominio,
  type ObjetivoDominio,
  type ResultadoEvaluacion,
  type ResultadoPasoSocratico,
  type SocraticState,
  type SocraticTemaState,
  type TipoPreguntaSocratica,
} from './socratico';

export const CLAVE_SOCRATICO = 'ml-ing.socratic.v1';

interface ValorContextoSocratico {
  socratic: SocraticState;
  temaDe(temaId: string): SocraticTemaState | undefined;
  guardarDiagnostico(temaId: string, niveles: readonly NivelDominio[]): void;
  registrarEvaluacion(
    temaId: string,
    indiceSub: number,
    resultado: ResultadoEvaluacion,
    tipoPregunta: TipoPreguntaSocratica,
  ): ResultadoPasoSocratico;
  completarEvaluacionFinal(temaId: string, aprobada: boolean): void;
  definirObjetivo(objetivo: ObjetivoDominio): void;
  importarMapaAscii(temaId: string, textoMapa: string, totalSubhabilidades: number): number;
  reiniciarSocratico(): void;
}

const SIMBOLO_SOCRATICO = Symbol.for('ml-ing.SocraticContext.v1');
const globalSocratico = globalThis as Record<
  symbol,
  ReturnType<typeof createContext<ValorContextoSocratico | null>> | undefined
>;
const ContextoSocratico =
  globalSocratico[SIMBOLO_SOCRATICO] ??
  (globalSocratico[SIMBOLO_SOCRATICO] = createContext<ValorContextoSocratico | null>(null));

function cargarSocraticoLocal(): SocraticState {
  try {
    const bruto = window.localStorage.getItem(CLAVE_SOCRATICO);
    if (!bruto) return socraticoVacio();
    return parsearSocratico(JSON.parse(bruto) as unknown) ?? socraticoVacio();
  } catch {
    return socraticoVacio();
  }
}

function guardarSocraticoLocal(estado: SocraticState) {
  try {
    window.localStorage.setItem(CLAVE_SOCRATICO, serializarSocratico(estado));
  } catch {
    // Storage bloqueado.
  }
}

export function SocraticProvider({children}: {children: ReactNode}) {
  const [socratic, setSocratic] = useState<SocraticState>(() => socraticoVacio());
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    setSocratic(cargarSocraticoLocal());
    setCargado(true);

    const alCambiarStorage = (evento: StorageEvent) => {
      if (evento.key !== CLAVE_SOCRATICO) return;
      if (!evento.newValue) {
        setSocratic(socraticoVacio());
        return;
      }
      try {
        setSocratic(parsearSocratico(JSON.parse(evento.newValue) as unknown) ?? socraticoVacio());
      } catch {
        setSocratic(socraticoVacio());
      }
    };
    window.addEventListener('storage', alCambiarStorage);
    return () => window.removeEventListener('storage', alCambiarStorage);
  }, []);

  useEffect(() => {
    if (cargado) {
      guardarSocraticoLocal(socratic);
    }
  }, [socratic, cargado]);

  const temaDe = useCallback(
    (temaId: string) => socratic.temas[temaId],
    [socratic.temas],
  );

  const guardarDiagnostico = useCallback(
    (temaId: string, niveles: readonly NivelDominio[]) => {
      setSocratic((prev) =>
        registrarDiagnosticoTema(prev, temaId, niveles, new Date().toISOString()),
      );
    },
    [],
  );

  const registrarEvaluacion = useCallback(
    (
      temaId: string,
      indiceSub: number,
      resultado: ResultadoEvaluacion,
      tipoPregunta: TipoPreguntaSocratica,
    ): ResultadoPasoSocratico => {
      const ahora = new Date().toISOString();
      const salida = evaluarRespuestaSocratica(
        socratic,
        temaId,
        indiceSub,
        resultado,
        tipoPregunta,
        ahora,
      );
      setSocratic(salida.estado);
      return salida;
    },
    [socratic],
  );

  const completarEvaluacionFinal = useCallback((temaId: string, aprobada: boolean) => {
    setSocratic((prev) =>
      registrarEvaluacionFinal(prev, temaId, aprobada, new Date().toISOString()),
    );
  }, []);

  const definirObjetivo = useCallback((objetivo: ObjetivoDominio) => {
    setSocratic((prev) => cambiarObjetivoDominio(prev, objetivo, new Date().toISOString()));
  }, []);

  const importarMapaAscii = useCallback(
    (temaId: string, textoMapa: string, totalSubhabilidades: number): number => {
      const ahora = new Date().toISOString();
      const {estado: nuevoEstado, actualizadas} = importarMapaAsciiATema(
        socratic,
        temaId,
        textoMapa,
        totalSubhabilidades,
        ahora,
      );
      if (actualizadas > 0) {
        setSocratic(nuevoEstado);
      }
      return actualizadas;
    },
    [socratic],
  );

  const reiniciarSocratico = useCallback(() => {
    try {
      window.localStorage.removeItem(CLAVE_SOCRATICO);
    } catch {
      // Storage bloqueado.
    }
    setSocratic(socraticoVacio());
  }, []);

  const valor = useMemo<ValorContextoSocratico>(
    () => ({
      socratic,
      temaDe,
      guardarDiagnostico,
      registrarEvaluacion,
      completarEvaluacionFinal,
      definirObjetivo,
      importarMapaAscii,
      reiniciarSocratico,
    }),
    [
      socratic,
      temaDe,
      guardarDiagnostico,
      registrarEvaluacion,
      completarEvaluacionFinal,
      definirObjetivo,
      importarMapaAscii,
      reiniciarSocratico,
    ],
  );

  return <ContextoSocratico.Provider value={valor}>{children}</ContextoSocratico.Provider>;
}

const DEFECTO_SOCRATICO: ValorContextoSocratico = {
  socratic: socraticoVacio(),
  temaDe: () => undefined,
  guardarDiagnostico() {},
  registrarEvaluacion(temaId, indiceSub, resultado, tipoPregunta) {
    return evaluarRespuestaSocratica(
      socraticoVacio(),
      temaId,
      indiceSub,
      resultado,
      tipoPregunta,
      new Date().toISOString(),
    );
  },
  completarEvaluacionFinal() {},
  definirObjetivo() {},
  importarMapaAscii: () => 0,
  reiniciarSocratico() {},
};

export function useSocratico(): ValorContextoSocratico {
  return useContext(ContextoSocratico) ?? DEFECTO_SOCRATICO;
}

// Preferencia de esquema de color: sigue al sistema por defecto ('system') y
// permite fijar 'light' o 'dark' desde la superficie de ajustes.
// Sigue la guía dark-mode-toggle: elimina la clave en localStorage al volver a
// 'system', sincroniza entre pestañas con el evento `storage` y nunca borra un
// override guardado si el SO cambia a coincidir temporalmente.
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

export type ModoColor = 'system' | 'light' | 'dark';

const CLAVE_COLOR = 'ml-ing.color-scheme.v1';

interface ValorContextoColor {
  modo: ModoColor;
  sistemaActual: 'light' | 'dark';
  cambiarModo(nuevoModo: ModoColor): void;
}

const SIMBOLO_CONTEXTO_COLOR = Symbol.for('ml-ing.ColorModeContext.v1');
const globalColor = globalThis as Record<
  symbol,
  ReturnType<typeof createContext<ValorContextoColor | null>> | undefined
>;
const ContextoColor =
  globalColor[SIMBOLO_CONTEXTO_COLOR] ??
  (globalColor[SIMBOLO_CONTEXTO_COLOR] = createContext<ValorContextoColor | null>(null));

function leerModoGuardado(): ModoColor {
  try {
    const valor = window.localStorage.getItem(CLAVE_COLOR);
    if (valor === 'light' || valor === 'dark') return valor;
  } catch {
    // Storage bloqueado: usar preferencia del sistema.
  }
  return 'system';
}

function sincronizarMetaColorScheme(modo: ModoColor) {
  const contenido = modo === 'system' ? 'light dark' : modo;
  let meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'color-scheme';
    document.head.appendChild(meta);
  }
  meta.content = contenido;
}

export function ColorModeProvider({children}: {children: ReactNode}) {
  const [modo, setModo] = useState<ModoColor>('system');
  const [sistemaActual, setSistemaActual] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const inicial = leerModoGuardado();
    setModo(inicial);
    sincronizarMetaColorScheme(inicial);

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    setSistemaActual(media.matches ? 'dark' : 'light');

    const alCambiarMedia = (evento: MediaQueryListEvent) => {
      // Solo actualiza la etiqueta informativa del SO; jamás borra un override guardado.
      setSistemaActual(evento.matches ? 'dark' : 'light');
    };

    const alCambiarStorage = (evento: StorageEvent) => {
      if (evento.key !== CLAVE_COLOR) return;
      const sincronizado =
        evento.newValue === 'light' || evento.newValue === 'dark' ? evento.newValue : 'system';
      setModo(sincronizado);
      sincronizarMetaColorScheme(sincronizado);
    };

    media.addEventListener('change', alCambiarMedia);
    window.addEventListener('storage', alCambiarStorage);
    return () => {
      media.removeEventListener('change', alCambiarMedia);
      window.removeEventListener('storage', alCambiarStorage);
    };
  }, []);

  const cambiarModo = useCallback((nuevoModo: ModoColor) => {
    setModo(nuevoModo);
    sincronizarMetaColorScheme(nuevoModo);
    try {
      if (nuevoModo === 'system') {
        window.localStorage.removeItem(CLAVE_COLOR);
      } else {
        window.localStorage.setItem(CLAVE_COLOR, nuevoModo);
      }
    } catch {
      // Storage bloqueado: el modo sigue activo en memoria para la sesión.
    }
  }, []);

  const valor = useMemo<ValorContextoColor>(
    () => ({modo, sistemaActual, cambiarModo}),
    [modo, sistemaActual, cambiarModo],
  );

  return <ContextoColor.Provider value={valor}>{children}</ContextoColor.Provider>;
}

const VALOR_DEFECTO_COLOR: ValorContextoColor = {
  modo: 'system',
  sistemaActual: 'light',
  cambiarModo(nuevoModo: ModoColor) {
    if (typeof window === 'undefined') return;
    sincronizarMetaColorScheme(nuevoModo);
    try {
      if (nuevoModo === 'system') {
        window.localStorage.removeItem(CLAVE_COLOR);
      } else {
        window.localStorage.setItem(CLAVE_COLOR, nuevoModo);
      }
    } catch {
      // Storage bloqueado.
    }
  },
};

export function useModoColor(): ValorContextoColor {
  return useContext(ContextoColor) ?? VALOR_DEFECTO_COLOR;
}

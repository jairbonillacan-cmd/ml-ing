// Preferencias visuales locales: esquema de color (system/light/dark) y tema
// oficial de Astryx (stone/neutral/matcha/butter).
// Sigue la guía dark-mode-toggle: elimina la clave en localStorage al volver a
// 'system', sincroniza entre pestañas con `storage` y nunca borra un override
// guardado si el SO coincide temporalmente.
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
import {defaultThemeSlug, themes, type ThemeSlug} from '../../astryx-themes';

export type ModoColor = 'system' | 'light' | 'dark';

export interface OpcionTemaVisual {
  slug: ThemeSlug;
  nombre: string;
  descripcion: string;
}

export const OPCIONES_TEMA_VISUAL: readonly OpcionTemaVisual[] = [
  {
    slug: 'stone',
    nombre: 'Stone (Editorial cálido)',
    descripcion: 'Piedra y pizarra suaves, contraste cómodo para lectura larga.',
  },
  {
    slug: 'matcha',
    nombre: 'Matcha (Orgánico)',
    descripcion: 'Verdes serenos y cálidos con aire botánico.',
  },
  {
    slug: 'butter',
    nombre: 'Butter (Luminoso)',
    descripcion: 'Tonos crema con acento azul amigable y expresivo.',
  },
  {
    slug: 'neutral',
    nombre: 'Neutral (Minimalista)',
    descripcion: 'Grises sobrios y discretos centrados en el texto.',
  },
] as const;

const CLAVE_COLOR = 'ml-ing.color-scheme.v1';
const CLAVE_TEMA = 'ml-ing.theme-slug.v1';

interface ValorContextoColor {
  modo: ModoColor;
  sistemaActual: 'light' | 'dark';
  tema: ThemeSlug;
  cambiarModo(nuevoModo: ModoColor): void;
  cambiarTema(nuevoTema: ThemeSlug): void;
}

const SIMBOLO_CONTEXTO_COLOR = Symbol.for('ml-ing.ColorModeContext.v1');
const globalColor = globalThis as Record<
  symbol,
  ReturnType<typeof createContext<ValorContextoColor | null>> | undefined
>;
const ContextoColor =
  globalColor[SIMBOLO_CONTEXTO_COLOR] ??
  (globalColor[SIMBOLO_CONTEXTO_COLOR] = createContext<ValorContextoColor | null>(null));

function esTemaValido(valor: string | null): valor is ThemeSlug {
  return valor !== null && Object.prototype.hasOwnProperty.call(themes, valor);
}

function leerModoGuardado(): ModoColor {
  try {
    const valor = window.localStorage.getItem(CLAVE_COLOR);
    if (valor === 'light' || valor === 'dark') return valor;
  } catch {
    // Storage bloqueado: usar preferencia del sistema.
  }
  return 'system';
}

function leerTemaGuardado(): ThemeSlug {
  try {
    const valor = window.localStorage.getItem(CLAVE_TEMA);
    if (esTemaValido(valor)) return valor;
  } catch {
    // Storage bloqueado.
  }
  return defaultThemeSlug;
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
  const [tema, setTema] = useState<ThemeSlug>(defaultThemeSlug);

  useEffect(() => {
    const modoInicial = leerModoGuardado();
    setModo(modoInicial);
    sincronizarMetaColorScheme(modoInicial);
    setTema(leerTemaGuardado());

    const media = window.matchMedia('(prefers-color-scheme: dark)');
    setSistemaActual(media.matches ? 'dark' : 'light');

    const alCambiarMedia = (evento: MediaQueryListEvent) => {
      setSistemaActual(evento.matches ? 'dark' : 'light');
    };

    const alCambiarStorage = (evento: StorageEvent) => {
      if (evento.key === CLAVE_COLOR) {
        const sincronizado =
          evento.newValue === 'light' || evento.newValue === 'dark' ? evento.newValue : 'system';
        setModo(sincronizado);
        sincronizarMetaColorScheme(sincronizado);
      } else if (evento.key === CLAVE_TEMA) {
        setTema(esTemaValido(evento.newValue) ? evento.newValue : defaultThemeSlug);
      }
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
      // Storage bloqueado: sigue activo en memoria para esta sesión.
    }
  }, []);

  const cambiarTema = useCallback((nuevoTema: ThemeSlug) => {
    if (!esTemaValido(nuevoTema)) return;
    setTema(nuevoTema);
    try {
      if (nuevoTema === defaultThemeSlug) {
        window.localStorage.removeItem(CLAVE_TEMA);
      } else {
        window.localStorage.setItem(CLAVE_TEMA, nuevoTema);
      }
    } catch {
      // Storage bloqueado.
    }
  }, []);

  const valor = useMemo<ValorContextoColor>(
    () => ({modo, sistemaActual, tema, cambiarModo, cambiarTema}),
    [modo, sistemaActual, tema, cambiarModo, cambiarTema],
  );

  return <ContextoColor.Provider value={valor}>{children}</ContextoColor.Provider>;
}

const VALOR_DEFECTO_COLOR: ValorContextoColor = {
  modo: 'system',
  sistemaActual: 'light',
  tema: defaultThemeSlug,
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
  cambiarTema(nuevoTema: ThemeSlug) {
    if (typeof window === 'undefined' || !esTemaValido(nuevoTema)) return;
    try {
      window.localStorage.setItem(CLAVE_TEMA, nuevoTema);
    } catch {
      // Storage bloqueado.
    }
  },
};

export function useModoColor(): ValorContextoColor {
  return useContext(ContextoColor) ?? VALOR_DEFECTO_COLOR;
}

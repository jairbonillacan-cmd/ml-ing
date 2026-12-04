// Proveedores globales: tema visual y modo de color (Astryx Theme),
// LayerProvider para toasts y capas, integración del router de Next,
// progreso local y espacio de estudio interactivo.
'use client';

import {useEffect, useLayoutEffect, useRef} from 'react';
import Link from 'next/link';
import {Theme} from '@astryxdesign/core/theme';
import {LayerProvider} from '@astryxdesign/core/Layer';
import {LinkProvider} from '@astryxdesign/core/Link';
import {themes} from '../../astryx-themes';
import {ColorModeProvider, useModoColor} from '@/progress/ColorModeContext';
import {ProgressProvider, AnuncioProgreso} from '@/progress/ProgressContext';
import {StudyProvider} from '@/progress/StudyContext';
import {SocraticProvider} from '@/progress/SocraticContext';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

function TemaConPreferencia({children}: {children: React.ReactNode}) {
  const {modo, sistemaActual, tema} = useModoColor();
  const primerRender = useRef(true);

  // Al cambiar color-scheme dinámicamente sin cambiar el nombre del tema,
  // Chromium puede conservar tokens light-dark() cacheados dentro de
  // @scope([data-astryx-theme]). Reaplicar el atributo en un reflow síncrono
  // antes del pintado invalida la cascada de inmediato sin desmontar diálogos.
  useIsomorphicLayoutEffect(() => {
    if (primerRender.current) {
      primerRender.current = false;
      return;
    }
    const nodos = Array.from(document.querySelectorAll<HTMLElement>('[data-astryx-theme]'));
    const valores = nodos.map((el) => el.getAttribute('data-astryx-theme'));
    for (const el of nodos) {
      el.removeAttribute('data-astryx-theme');
    }
    void document.documentElement.offsetHeight;
    nodos.forEach((el, idx) => {
      const val = valores[idx];
      if (val !== null) el.setAttribute('data-astryx-theme', val);
    });
  }, [modo, sistemaActual]);

  return (
    <Theme theme={themes[tema]} mode={modo}>
      <LayerProvider>{children}</LayerProvider>
    </Theme>
  );
}

export function Providers({children}: {children: React.ReactNode}) {
  return (
    <ColorModeProvider>
      <TemaConPreferencia>
        <LinkProvider component={Link}>
          <ProgressProvider>
            <StudyProvider>
              <SocraticProvider>
                {children}
                <AnuncioProgreso />
              </SocraticProvider>
            </StudyProvider>
          </ProgressProvider>
        </LinkProvider>
      </TemaConPreferencia>
    </ColorModeProvider>
  );
}

// Proveedores globales: tema visual y modo de color (Astryx Theme),
// LayerProvider para toasts y capas, integración del router de Next,
// progreso local y espacio de estudio interactivo.
'use client';

import Link from 'next/link';
import {Theme} from '@astryxdesign/core/theme';
import {LayerProvider} from '@astryxdesign/core/Layer';
import {LinkProvider} from '@astryxdesign/core/Link';
import {themes} from '../../astryx-themes';
import {ColorModeProvider, useModoColor} from '@/progress/ColorModeContext';
import {ProgressProvider, AnuncioProgreso} from '@/progress/ProgressContext';
import {StudyProvider} from '@/progress/StudyContext';
import {SocraticProvider} from '@/progress/SocraticContext';

function TemaConPreferencia({children}: {children: React.ReactNode}) {
  const {modo, tema} = useModoColor();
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

// Proveedores globales: preferencia de color, tema Astryx, integración del
// router de Next con los enlaces de Astryx y el provider de progreso.
'use client';

import Link from 'next/link';
import {Theme} from '@astryxdesign/core/theme';
import {LinkProvider} from '@astryxdesign/core/Link';
import {themes, defaultThemeSlug} from '../../astryx-themes';
import {ColorModeProvider, useModoColor} from '@/progress/ColorModeContext';
import {ProgressProvider, AnuncioProgreso} from '@/progress/ProgressContext';

function TemaConPreferencia({children}: {children: React.ReactNode}) {
  const {modo} = useModoColor();
  return (
    <Theme theme={themes[defaultThemeSlug]} mode={modo}>
      {children}
    </Theme>
  );
}

export function Providers({children}: {children: React.ReactNode}) {
  return (
    <ColorModeProvider>
      <TemaConPreferencia>
        <LinkProvider component={Link}>
          <ProgressProvider>
            {children}
            <AnuncioProgreso />
          </ProgressProvider>
        </LinkProvider>
      </TemaConPreferencia>
    </ColorModeProvider>
  );
}

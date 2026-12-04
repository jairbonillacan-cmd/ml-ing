// Marco de la app: AppShell con SideNav (salto rápido Ctrl+K, búsqueda,
// biblioteca de recursos, rutas por área con conteo de avance y preferencias).
'use client';

import {AppShell} from '@astryxdesign/core/AppShell';
import {
  SideNav,
  SideNavHeading,
  SideNavSection,
  SideNavItem,
} from '@astryxdesign/core/SideNav';
import {Text} from '@astryxdesign/core/Text';
import {usePathname} from 'next/navigation';
import type {ReactNode} from 'react';
import {
  PanelProgresoPreferencias,
  PreferenciasDialogProvider,
} from '@/components/PanelProgresoPreferencias';
import {
  BotonPaletaComandos,
  PaletaComandosProvider,
  type ComandoRutaResumen,
  type ComandoTemaResumen,
} from '@/components/PaletaComandos';
import {useProgreso} from '@/progress/ProgressContext';
import {avanceDeTemas, progresoVacio} from '@/progress/model';

export interface ItemRutaNav {
  id: string;
  nombre: string;
  href: string;
  temaIds: string[];
}

export interface SeccionNav {
  titulo: string;
  rutas: ItemRutaNav[];
}

function rutaActivaDesdePathname(
  pathname: string,
  temaARuta: Record<string, string>,
): string | null {
  if (pathname.startsWith('/rutas/')) {
    return pathname.slice('/rutas/'.length).replace(/\/$/, '');
  }
  if (pathname.startsWith('/temas/')) {
    const temaId = pathname.slice('/temas/'.length).replace(/\/$/, '');
    return temaARuta[temaId] ?? null;
  }
  return null;
}

export function AppFrame({
  children,
  secciones,
  temaARuta = {},
  comandosRutas = [],
  comandosTemas = [],
}: {
  children: ReactNode;
  secciones: SeccionNav[];
  temaARuta?: Record<string, string>;
  comandosRutas?: ComandoRutaResumen[];
  comandosTemas?: ComandoTemaResumen[];
}) {
  const pathname = usePathname();
  const rutaActivaId = rutaActivaDesdePathname(pathname, temaARuta);
  const {progress} = useProgreso();
  const estado = progress ?? progresoVacio();

  return (
    <PaletaComandosProvider rutas={comandosRutas} temas={comandosTemas}>
      <PreferenciasDialogProvider>
        <AppShell
          height="auto"
          contentPadding={6}
          sideNav={
            <SideNav
              header={
                <SideNavHeading
                  heading="ML-ING"
                  subheading="Aprende a tu ritmo"
                  headingHref="/"
                />
              }
              topContent={<BotonPaletaComandos label="Salto rápido" variant="secondary" size="sm" width="100%" />}
              footer={<PanelProgresoPreferencias variant="ghost" size="sm" width="100%" />}
            >
              <SideNavSection title="Panorama">
                <SideNavItem label="Inicio" href="/" isSelected={pathname === '/'} />
                <SideNavItem
                  label="Estudiar (0–5)"
                  href="/estudiar"
                  isSelected={pathname === '/estudiar' || pathname.startsWith('/estudiar/')}
                />
                <SideNavItem
                  label="Buscar"
                  href="/buscar"
                  isSelected={pathname === '/buscar' || pathname.startsWith('/buscar/')}
                />
                <SideNavItem
                  label="Recursos"
                  href="/recursos"
                  isSelected={pathname === '/recursos' || pathname.startsWith('/recursos/')}
                />
              </SideNavSection>
              {secciones.map((seccion) => (
                <SideNavSection key={seccion.titulo} title={seccion.titulo}>
                  {seccion.rutas.map((ruta) => {
                    const av = avanceDeTemas(estado, ruta.temaIds);
                    const pct = Math.round(av.ratio * 100);
                    return (
                      <SideNavItem
                        key={ruta.id}
                        label={ruta.nombre}
                        href={ruta.href}
                        isSelected={rutaActivaId === ruta.id}
                        endContent={
                          av.completados > 0 ? (
                            <Text type="supporting" color="secondary" hasTabularNumbers>
                              {pct}%
                            </Text>
                          ) : undefined
                        }
                      />
                    );
                  })}
                </SideNavSection>
              ))}
            </SideNav>
          }
        >
          {children}
        </AppShell>
      </PreferenciasDialogProvider>
    </PaletaComandosProvider>
  );
}

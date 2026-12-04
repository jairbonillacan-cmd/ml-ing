// Marco de la app: AppShell con SideNav (brand, búsqueda, rutas por área y
// acceso a progreso/preferencias). Resalta la ruta activa incluso al estudiar
// un tema dentro de /temas/[topicId].
'use client';

import {AppShell} from '@astryxdesign/core/AppShell';
import {
  SideNav,
  SideNavHeading,
  SideNavSection,
  SideNavItem,
} from '@astryxdesign/core/SideNav';
import {usePathname} from 'next/navigation';
import type {ReactNode} from 'react';
import {PanelProgresoPreferencias} from '@/components/PanelProgresoPreferencias';

export interface ItemRutaNav {
  id: string;
  nombre: string;
  href: string;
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
}: {
  children: ReactNode;
  secciones: SeccionNav[];
  temaARuta?: Record<string, string>;
}) {
  const pathname = usePathname();
  const rutaActivaId = rutaActivaDesdePathname(pathname, temaARuta);

  return (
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
          footer={<PanelProgresoPreferencias variant="ghost" size="sm" width="100%" />}
        >
          <SideNavSection title="Panorama">
            <SideNavItem label="Inicio" href="/" isSelected={pathname === '/'} />
            <SideNavItem
              label="Buscar"
              href="/buscar"
              icon="search"
              selectedIcon="search"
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
              {seccion.rutas.map((ruta) => (
                <SideNavItem
                  key={ruta.id}
                  label={ruta.nombre}
                  href={ruta.href}
                  isSelected={rutaActivaId === ruta.id}
                />
              ))}
            </SideNavSection>
          ))}
        </SideNav>
      }
    >
      {children}
    </AppShell>
  );
}

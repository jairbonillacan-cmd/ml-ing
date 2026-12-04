// Página de una ruta: cabecera, metadatos, índice de módulos, filtro de
// pendientes y avance. Estática (SSG) sobre el catálogo validado.
import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {Heading, Text} from '@astryxdesign/core/Text';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Badge} from '@astryxdesign/core/Badge';
import {Breadcrumbs, BreadcrumbItem} from '@astryxdesign/core/Breadcrumbs';
import {getCatalogo} from '@/content/load';
import {formatearDuracion, pluralizar} from '@/content/formato';
import {VistaRutaModulos} from '@/components/VistaRutaModulos';

interface Props {
  params: Promise<{pathId: string}>;
}

export function generateStaticParams() {
  return getCatalogo().rutas.map((ruta) => ({pathId: ruta.id}));
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {pathId} = await params;
  const ruta = getCatalogo().rutaPorId.get(pathId);
  if (!ruta) return {title: 'Ruta no encontrada'};
  return {title: ruta.nombre, description: ruta.descripcion};
}

export default async function PaginaRuta({params}: Props) {
  const {pathId} = await params;
  const catalogo = getCatalogo();
  const ruta = catalogo.rutaPorId.get(pathId);
  if (!ruta) notFound();

  const temasTotales = ruta.modulos.flatMap((m) => m.temas);
  const minutosTotales = temasTotales.reduce((n, t) => n + (t.minutosEstimados ?? 0), 0);

  const modulosVista = ruta.modulos.map((modulo) => ({
    id: modulo.id,
    nombre: modulo.nombre,
    descripcion: modulo.descripcion,
    temas: modulo.temas.map((tema) => ({
      id: tema.id,
      titulo: tema.titulo,
      minutosEstimados: tema.minutosEstimados,
    })),
  }));

  return (
    <Section variant="transparent" padding={6} maxWidth={960}>
      <VStack gap={5}>
        <Breadcrumbs label="Migas de pan">
          <BreadcrumbItem href="/">Inicio</BreadcrumbItem>
          <BreadcrumbItem isCurrent>{ruta.nombre}</BreadcrumbItem>
        </Breadcrumbs>

        <VStack gap={2}>
          <HStack gap={3} vAlign="center" wrap="wrap">
            <Heading level={1} textWrap="balance">
              {ruta.nombre}
            </Heading>
            {ruta.isProvisional && (
              <Badge variant="warning" label="Contenido provisional" />
            )}
          </HStack>
          <Text type="large" textWrap="pretty">
            {ruta.descripcion}
          </Text>
          <Text type="supporting" color="secondary">
            {pluralizar(ruta.modulos.length, 'módulo', 'módulos')} ·{' '}
            {pluralizar(temasTotales.length, 'tema', 'temas')}
            {minutosTotales > 0 ? ` · ≈ ${formatearDuracion(minutosTotales)} estimadas` : ''}
          </Text>
          {ruta.publico && (
            <Text color="secondary">Pensada para: {ruta.publico}</Text>
          )}
          {ruta.requisitos && ruta.requisitos.length > 0 && (
            <Text type="supporting" color="secondary">
              Requisitos: {ruta.requisitos.join(' · ')}
            </Text>
          )}
        </VStack>

        <VistaRutaModulos rutaNombre={ruta.nombre} modulos={modulosVista} />
      </VStack>
    </Section>
  );
}

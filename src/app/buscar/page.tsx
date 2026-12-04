// Página de búsqueda global en el catálogo: índice generado en build,
// búsqueda instantánea 100% local en el navegador (sin backend ni rastreo).
import type {Metadata} from 'next';
import {Heading, Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Breadcrumbs, BreadcrumbItem} from '@astryxdesign/core/Breadcrumbs';
import {getCatalogo} from '@/content/load';
import {construirIndiceBusqueda} from '@/content/busqueda';
import {BuscadorCatalogo} from '@/components/BuscadorCatalogo';

export const metadata: Metadata = {
  title: 'Buscar',
  description:
    'Busca temas, ideas clave y recursos universitarios verificados en todo el catálogo de ML-ING.',
};

export default function PaginaBuscar() {
  const catalogo = getCatalogo();
  const indice = construirIndiceBusqueda(catalogo);

  return (
    <Section variant="transparent" padding={6} maxWidth={960}>
      <VStack gap={5}>
        <Breadcrumbs label="Migas de pan">
          <BreadcrumbItem href="/">Inicio</BreadcrumbItem>
          <BreadcrumbItem isCurrent>Buscar</BreadcrumbItem>
        </Breadcrumbs>

        <VStack gap={2}>
          <Heading level={1}>Buscar en el catálogo</Heading>
          <Text color="secondary">
            Encuentra temas por concepto, resumen o idea clave, o localiza recursos universitarios
            por nombre y proveedor. Sin importar tildes ni mayúsculas.
          </Text>
        </VStack>

        <BuscadorCatalogo
          indice={indice}
          totalTemas={catalogo.temaPorId.size}
          totalRutas={catalogo.rutas.length}
        />
      </VStack>
    </Section>
  );
}

// Biblioteca global de recursos universitarios y fuentes abiertas (/recursos).
// Deduplica todos los recursos por URL en el build y permite filtrarlos por
// área, tipo, rol, acceso, idioma y texto libre en el navegador.
import type {Metadata} from 'next';
import {Heading, Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Breadcrumbs, BreadcrumbItem} from '@astryxdesign/core/Breadcrumbs';
import {getCatalogo} from '@/content/load';
import {ACCESS_ETIQUETAS, KIND_ETIQUETAS, ROLE_ETIQUETAS} from '@/content/schema';
import {construirBiblioteca, gruposDeFiltro} from '@/content/recursos';
import {BibliotecaRecursos} from '@/components/BibliotecaRecursos';

export const metadata: Metadata = {
  title: 'Biblioteca de recursos',
  description:
    'Explora y filtra todas las fuentes universitarias, libros abiertos y laboratorios verificados en los que se apoya ML-ING.',
};

export default function PaginaRecursos() {
  const catalogo = getCatalogo();
  const biblioteca = construirBiblioteca(catalogo);
  const grupos = gruposDeFiltro(biblioteca);

  return (
    <Section variant="transparent" padding={6} maxWidth={960}>
      <VStack gap={5}>
        <Breadcrumbs label="Migas de pan">
          <BreadcrumbItem href="/">Inicio</BreadcrumbItem>
          <BreadcrumbItem isCurrent>Biblioteca de recursos</BreadcrumbItem>
        </Breadcrumbs>

        <VStack gap={2}>
          <Heading level={1} textWrap="balance">
            Biblioteca de recursos
          </Heading>
          <Text color="secondary" textWrap="pretty">
            Cursos universitarios, libros abiertos, laboratorios y guías oficiales en los que se
            apoyan las rutas de ML-ING. Cada fuente se enlaza a su sitio original y muestra su
            estado de verificación y licencia.
          </Text>
        </VStack>

        <BibliotecaRecursos
          biblioteca={biblioteca}
          grupos={grupos}
          etiquetas={{
            kinds: KIND_ETIQUETAS,
            accesos: ACCESS_ETIQUETAS,
            roles: ROLE_ETIQUETAS,
          }}
        />
      </VStack>
    </Section>
  );
}

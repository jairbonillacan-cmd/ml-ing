// Centro de estudio socrático (/estudiar): cola global de repaso espaciado,
// seguimiento de dominio 0–5 por ruta y puente con la skill `socratic-tutor`.
import type {Metadata} from 'next';
import {Heading, Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Breadcrumbs, BreadcrumbItem} from '@astryxdesign/core/Breadcrumbs';
import {getCatalogo} from '@/content/load';
import {
  CentroEstudioSocratico,
  type RutaEstudioResumen,
} from '@/components/CentroEstudioSocratico';
import type {TemaCatalogoSocratico} from '@/progress/socratico';

export const metadata: Metadata = {
  title: 'Estudiar (Método socrático 0–5)',
  description:
    'Entrena con el método socrático basado en socratic-tutor de Jane Street: diagnóstico, mapa de dominio 0–5, una pregunta a la vez, abogado del diablo y repaso espaciado.',
};

export default function PaginaEstudiar() {
  const catalogo = getCatalogo();

  const temas: TemaCatalogoSocratico[] = catalogo.todosLosTemas().map(({tema, modulo, ruta}) => ({
    id: tema.id,
    titulo: tema.titulo,
    rutaId: ruta.id,
    rutaNombre: ruta.nombre,
    moduloNombre: modulo.nombre,
    ideasClave: tema.ideasClave,
  }));

  const rutas: RutaEstudioResumen[] = catalogo.rutas.map((ruta) => {
    const temasRuta = ruta.modulos.flatMap((m) => m.temas);
    return {
      id: ruta.id,
      nombre: ruta.nombre,
      primerTemaId: temasRuta[0]?.id ?? '',
      primerTemaTitulo: temasRuta[0]?.titulo ?? '',
      temaIds: temasRuta.map((t) => t.id),
      totalIdeas: temasRuta.reduce((n, t) => n + t.ideasClave.length, 0),
    };
  });

  return (
    <Section variant="transparent" padding={6} maxWidth={1040}>
      <VStack gap={5}>
        <Breadcrumbs label="Migas de pan">
          <BreadcrumbItem href="/">Inicio</BreadcrumbItem>
          <BreadcrumbItem isCurrent>Estudiar (Socrático)</BreadcrumbItem>
        </Breadcrumbs>

        <VStack gap={2}>
          <Heading level={1} textWrap="balance">
            Centro de estudio socrático
          </Heading>
          <Text color="secondary" textWrap="pretty">
            Basado en la skill <strong>socratic-tutor</strong> de Jane Street: en vez de releer
            pasivamente, pon a prueba tu comprensión con diagnóstico inicial, escala estricta 0–5,
            abogado del diablo, repaso espaciado y evaluación final mixta.
          </Text>
        </VStack>

        <CentroEstudioSocratico temas={temas} rutas={rutas} />
      </VStack>
    </Section>
  );
}

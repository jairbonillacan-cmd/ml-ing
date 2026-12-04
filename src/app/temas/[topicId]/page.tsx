// Página de un tema: cabecera limpia + estudio enfocado por pestañas
// (Aprender, Estudio socrático 0–5, Práctica y notas, Profundizar) + navegación.
import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {Heading, Text} from '@astryxdesign/core/Text';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Divider} from '@astryxdesign/core/Divider';
import {Badge} from '@astryxdesign/core/Badge';
import {Breadcrumbs, BreadcrumbItem} from '@astryxdesign/core/Breadcrumbs';
import {
  ACCESS_ETIQUETAS,
  KIND_ETIQUETAS,
  ROLE_ETIQUETAS,
  esLicenciaNoDeclarada,
  estadoVerificacion,
  type Recurso,
} from '@/content/schema';
import {getCatalogo} from '@/content/load';
import {limpiarMarkdownSimple} from '@/content/busqueda';
import {formatearDuracion} from '@/content/formato';
import {extraerCriteriosDeLogro} from '@/progress/estudio';
import {BotonTemaCompletado} from '@/components/BotonTemaCompletado';
import {MarkdownContenido} from '@/components/MarkdownContenido';
import {EspacioEstudioTema} from '@/components/EspacioEstudioTema';
import type {RecursoVista} from '@/components/RecursosTemaInteractivos';
import {NavegacionTema} from '@/components/SiguientePendienteRuta';

interface Props {
  params: Promise<{topicId: string}>;
}

export function generateStaticParams() {
  return Array.from(getCatalogo().temaPorId.keys()).map((topicId) => ({topicId}));
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {topicId} = await params;
  const ubicacion = getCatalogo().rutaDeTema(topicId);
  if (!ubicacion) return {title: 'Tema no encontrado'};
  const plano = limpiarMarkdownSimple(ubicacion.tema.resumen);
  return {
    title: `${ubicacion.tema.titulo} · ${ubicacion.ruta.nombre}`,
    description: plano.length > 155 ? `${plano.slice(0, 155)}…` : plano,
  };
}

function prepararRecursoVista(recurso: Recurso): RecursoVista {
  const detalles: string[] = [];
  if (recurso.provider) detalles.push(recurso.provider);
  if (recurso.kind) detalles.push(KIND_ETIQUETAS[recurso.kind]);
  if (recurso.access) detalles.push(ACCESS_ETIQUETAS[recurso.access]);
  if (!esLicenciaNoDeclarada(recurso.license) && recurso.license) {
    detalles.push(`Licencia: ${recurso.license.spdx}`);
  }

  const estado = estadoVerificacion(recurso);
  const fecha = recurso.verification?.lastVerified;
  const verifVariante =
    estado === 'verified' ? 'success' : estado === 'partial' ? 'accent' : 'warning';
  const verifEtiqueta =
    estado === 'verified'
      ? fecha
        ? `Verificado (${fecha})`
        : 'Enlace verificado'
      : estado === 'partial'
        ? fecha
          ? `Verificación parcial (${fecha})`
          : 'Verificación parcial'
        : 'Sin verificar';

  const roles = recurso.roles ?? [];

  return {
    url: recurso.url,
    titulo: recurso.titulo,
    detalles,
    descripcion: recurso.descripcion,
    entryPoints: recurso.entryPoints,
    notes: recurso.notes,
    roles,
    rolesEtiquetas: roles.map((r) => ROLE_ETIQUETAS[r]),
    verifVariante,
    verifEtiqueta,
    soloEnlace: esLicenciaNoDeclarada(recurso.license),
    idiomaEtiqueta:
      recurso.idioma && recurso.idioma !== 'es'
        ? recurso.idioma === 'en'
          ? 'En inglés'
          : 'Otro idioma'
        : undefined,
  };
}

export default async function PaginaTema({params}: Props) {
  const {topicId} = await params;
  const catalogo = getCatalogo();
  const ubicacion = catalogo.rutaDeTema(topicId);
  if (!ubicacion) notFound();
  const {tema, modulo, ruta} = ubicacion;
  const {anterior, siguiente} = catalogo.vecinos(topicId);
  const temasRuta = catalogo.temasDeRuta(ruta.id).map((u) => ({
    id: u.tema.id,
    titulo: u.tema.titulo,
    moduloNombre: u.modulo.nombre,
  }));

  const {introduccion, criterios} = extraerCriteriosDeLogro(tema.practica.enunciado);
  const recursosVista = tema.recursos.map(prepararRecursoVista);

  return (
    <Section variant="transparent" padding={6} maxWidth={820}>
      <VStack gap={5}>
        <Breadcrumbs label="Migas de pan">
          <BreadcrumbItem href="/">Inicio</BreadcrumbItem>
          <BreadcrumbItem href={`/rutas/${ruta.id}`}>{ruta.nombre}</BreadcrumbItem>
          <BreadcrumbItem isCurrent>{tema.titulo}</BreadcrumbItem>
        </Breadcrumbs>

        <VStack gap={2}>
          <HStack hAlign="between" vAlign="center" wrap="wrap" gap={3}>
            <Heading level={1} textWrap="balance">
              {tema.titulo}
            </Heading>
            <BotonTemaCompletado temaId={tema.id} tituloTema={tema.titulo} />
          </HStack>
          <HStack gap={3} wrap="wrap" vAlign="center">
            <Text type="supporting" color="secondary">
              {ruta.nombre} · {modulo.nombre}
              {tema.minutosEstimados ? ` · ≈ ${formatearDuracion(tema.minutosEstimados)}` : ''}
            </Text>
            {ruta.isProvisional && <Badge variant="warning" label="Ruta provisional" />}
          </HStack>
        </VStack>

        <EspacioEstudioTema
          temaId={tema.id}
          temaTitulo={tema.titulo}
          rutaNombre={ruta.nombre}
          moduloNombre={modulo.nombre}
          ideas={tema.ideasClave}
          preguntasSocraticas={tema.preguntasSocraticas}
          criterios={criterios}
          pasos={tema.practica.pasos ?? []}
          recursos={recursosVista}
          resumenNode={<MarkdownContenido contenido={tema.resumen} />}
          practicaIntroNode={<MarkdownContenido contenido={introduccion} />}
        />

        <Divider />

        <NavegacionTema
          temaActualId={tema.id}
          rutaId={ruta.id}
          rutaNombre={ruta.nombre}
          anterior={
            anterior
              ? {
                  id: anterior.tema.id,
                  titulo: anterior.tema.titulo,
                  moduloNombre: anterior.modulo.nombre,
                }
              : undefined
          }
          siguiente={
            siguiente
              ? {
                  id: siguiente.tema.id,
                  titulo: siguiente.tema.titulo,
                  moduloNombre: siguiente.modulo.nombre,
                }
              : undefined
          }
          temasRuta={temasRuta}
        />
      </VStack>
    </Section>
  );
}

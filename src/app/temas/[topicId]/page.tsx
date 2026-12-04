// Página de un tema: espacio de estudio interactivo en español con síntesis
// Markdown, tarjetas de repaso activo, práctica comprobable paso a paso,
// notas personales locales y fuentes verificadas con filtro por rol.
import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {Heading, Text} from '@astryxdesign/core/Text';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Divider} from '@astryxdesign/core/Divider';
import {Badge} from '@astryxdesign/core/Badge';
import {Link} from '@astryxdesign/core/Link';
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
import {TutorSocraticoTema} from '@/components/TutorSocraticoTema';
import {PracticaInteractiva} from '@/components/PracticaInteractiva';
import {NotasPersonalesTema} from '@/components/NotasPersonalesTema';
import {
  RecursosTemaInteractivos,
  type RecursoVista,
} from '@/components/RecursosTemaInteractivos';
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
    <Section variant="transparent" padding={6} maxWidth={960}>
      <VStack gap={5}>
        <Breadcrumbs label="Migas de pan">
          <BreadcrumbItem href="/">Inicio</BreadcrumbItem>
          <BreadcrumbItem href={`/rutas/${ruta.id}`}>{ruta.nombre}</BreadcrumbItem>
          <BreadcrumbItem isCurrent>{tema.titulo}</BreadcrumbItem>
        </Breadcrumbs>

        <VStack gap={3}>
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
          <HStack gap={3} wrap="wrap" vAlign="center">
            <Link href="#resumen" hasUnderline>
              <Text type="supporting">Resumen</Text>
            </Link>
            <Link href="#ideas-clave" hasUnderline>
              <Text type="supporting">Estudio socrático (0–5)</Text>
            </Link>
            <Link href="#practica" hasUnderline>
              <Text type="supporting">Práctica</Text>
            </Link>
            <Link href="#notas" hasUnderline>
              <Text type="supporting">Notas</Text>
            </Link>
            <Link href="#profundizar" hasUnderline>
              <Text type="supporting">Profundizar ({recursosVista.length})</Text>
            </Link>
          </HStack>
        </VStack>

        <Divider />

        <VStack gap={3}>
          <Heading level={2} id="resumen">
            Resumen
          </Heading>
          <MarkdownContenido contenido={tema.resumen} />
        </VStack>

        <Divider />

        <VStack gap={3}>
          <Heading level={2} id="ideas-clave">
            Ideas clave y dominio socrático (0–5)
          </Heading>
          <TutorSocraticoTema
            temaId={tema.id}
            temaTitulo={tema.titulo}
            rutaNombre={ruta.nombre}
            moduloNombre={modulo.nombre}
            ideas={tema.ideasClave}
          />
        </VStack>

        <Divider />

        <VStack gap={3}>
          <Heading level={2} id="practica">
            Ponlo en práctica
          </Heading>
          <PracticaInteractiva
            temaId={tema.id}
            criterios={criterios}
            pasos={tema.practica.pasos ?? []}
          >
            <MarkdownContenido contenido={introduccion} />
          </PracticaInteractiva>
        </VStack>

        <Divider />

        <VStack gap={2}>
          <Heading level={2} id="notas">
            Cuaderno personal
          </Heading>
          <NotasPersonalesTema temaId={tema.id} />
        </VStack>

        <Divider />

        <VStack gap={3}>
          <Heading level={2} id="profundizar">
            Para profundizar
          </Heading>
          <Text color="secondary" textWrap="pretty">
            Fuentes originales (en su mayoría en inglés) elegidas para este tema. Los enlaces se
            marcan como verificados solo cuando se comprobó la URL; los recursos con licencia no
            declarada se enlazan, nunca se copian.
          </Text>
          <RecursosTemaInteractivos recursos={recursosVista} />
        </VStack>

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

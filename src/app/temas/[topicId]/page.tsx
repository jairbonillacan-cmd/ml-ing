// Página de un tema: síntesis en español renderizada desde Markdown seguro
// (resumen, ideas clave, práctica autoevaluable) y recursos verificados para
// profundizar. Estática (SSG).
import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {Heading, Text} from '@astryxdesign/core/Text';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {List, ListItem} from '@astryxdesign/core/List';
import {Divider} from '@astryxdesign/core/Divider';
import {Badge} from '@astryxdesign/core/Badge';
import {StatusDot} from '@astryxdesign/core/StatusDot';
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
import {BotonTemaCompletado} from '@/components/BotonTemaCompletado';
import {MarkdownContenido} from '@/components/MarkdownContenido';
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

function estadoVerificacionInfo(recurso: Recurso): {
  variante: 'success' | 'accent' | 'warning';
  etiqueta: string;
} {
  const estado = estadoVerificacion(recurso);
  const fecha = recurso.verification?.lastVerified;
  if (estado === 'verified') {
    return {
      variante: 'success',
      etiqueta: fecha ? `Verificado (${fecha})` : 'Enlace verificado',
    };
  }
  if (estado === 'partial') {
    return {
      variante: 'accent',
      etiqueta: fecha ? `Verificación parcial (${fecha})` : 'Verificación parcial',
    };
  }
  return {variante: 'warning', etiqueta: 'Sin verificar'};
}

function FilaRecurso({recurso}: {recurso: Recurso}) {
  const detalles: string[] = [];
  if (recurso.provider) detalles.push(recurso.provider);
  if (recurso.kind) detalles.push(KIND_ETIQUETAS[recurso.kind]);
  if (recurso.access) detalles.push(ACCESS_ETIQUETAS[recurso.access]);
  if (!esLicenciaNoDeclarada(recurso.license) && recurso.license) {
    detalles.push(`Licencia: ${recurso.license.spdx}`);
  }

  const verif = estadoVerificacionInfo(recurso);

  return (
    <ListItem
      itemKey={recurso.url}
      label={
        <Link href={recurso.url} isExternalLink hasUnderline>
          {recurso.titulo}
        </Link>
      }
      description={
        <VStack gap={1.5}>
          {detalles.length > 0 && (
            <Text type="supporting" color="secondary">
              {detalles.join(' · ')}
            </Text>
          )}
          {recurso.descripcion && (
            <Text type="supporting" textWrap="pretty">
              {recurso.descripcion}
            </Text>
          )}
          {recurso.entryPoints && (
            <Text type="supporting" color="secondary">
              Por dónde entrar: {recurso.entryPoints}
            </Text>
          )}
          {recurso.notes && (
            <Text type="supporting" color="secondary">
              Nota: {recurso.notes}
            </Text>
          )}
          <HStack gap={2} wrap="wrap" vAlign="center">
            <HStack gap={1.5} vAlign="center">
              <StatusDot variant={verif.variante} label={verif.etiqueta} />
              <Text type="supporting" color="secondary">
                {verif.etiqueta}
              </Text>
            </HStack>
            {recurso.roles?.map((rol) => (
              <Badge key={rol} variant="info" label={ROLE_ETIQUETAS[rol]} />
            ))}
            {esLicenciaNoDeclarada(recurso.license) && (
              <Badge variant="neutral" label="Solo enlace (sin licencia para copiar)" />
            )}
            {recurso.idioma && recurso.idioma !== 'es' && (
              <Badge
                variant="neutral"
                label={recurso.idioma === 'en' ? 'En inglés' : 'Otro idioma'}
              />
            )}
          </HStack>
        </VStack>
      }
    />
  );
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

  return (
    <Section variant="transparent" padding={6} maxWidth={960}>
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
            <BotonTemaCompletado temaId={tema.id} />
          </HStack>
          <HStack gap={3} wrap="wrap" vAlign="center">
            <Text type="supporting" color="secondary">
              {ruta.nombre} · {modulo.nombre}
              {tema.minutosEstimados ? ` · ≈ ${formatearDuracion(tema.minutosEstimados)}` : ''}
            </Text>
            {ruta.isProvisional && <Badge variant="warning" label="Ruta provisional" />}
          </HStack>
        </VStack>

        <VStack gap={3}>
          <Heading level={2}>Resumen</Heading>
          <MarkdownContenido contenido={tema.resumen} />
        </VStack>

        <Divider />

        <VStack gap={2}>
          <Heading level={2}>Ideas clave</Heading>
          <List listStyle="disc">
            {tema.ideasClave.map((idea, i) => (
              <ListItem key={i} align="first-line" label={<Text textWrap="pretty">{idea}</Text>} />
            ))}
          </List>
        </VStack>

        <Divider />

        <VStack gap={3}>
          <Heading level={2}>Ponlo en práctica</Heading>
          <MarkdownContenido contenido={tema.practica.enunciado} />
          {tema.practica.pasos && (
            <VStack gap={2}>
              <Heading level={3}>Pasos sugeridos</Heading>
              <List listStyle="decimal">
                {tema.practica.pasos.map((paso, i) => (
                  <ListItem
                    key={i}
                    align="first-line"
                    label={<Text textWrap="pretty">{paso}</Text>}
                  />
                ))}
              </List>
            </VStack>
          )}
        </VStack>

        <Divider />

        <VStack gap={2}>
          <Heading level={2}>Para profundizar</Heading>
          <Text color="secondary" textWrap="pretty">
            Fuentes originales (en su mayoría en inglés) elegidas para este tema. Los enlaces se
            marcan como verificados solo cuando se comprobó la URL; los recursos con licencia no
            declarada se enlazan, nunca se copian.
          </Text>
          <List hasDividers edge="outset">
            {tema.recursos.map((recurso) => (
              <FilaRecurso key={recurso.url} recurso={recurso} />
            ))}
          </List>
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

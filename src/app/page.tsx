// Panel de inicio: propuesta de valor, acceso rápido, continuar estudio,
// avance global y rutas organizadas por área con duración estimada.
import type {Metadata} from 'next';
import {Heading, Text} from '@astryxdesign/core/Text';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {List, ListItem} from '@astryxdesign/core/List';
import {Divider} from '@astryxdesign/core/Divider';
import {Badge} from '@astryxdesign/core/Badge';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {getCatalogo} from '@/content/load';
import {construirBiblioteca} from '@/content/recursos';
import {formatearDuracion, pluralizar} from '@/content/formato';
import {AvanceTemas} from '@/components/AvanceTemas';
import {ContinuarEstudio} from '@/components/ContinuarEstudio';
import {PanelProgresoPreferencias} from '@/components/PanelProgresoPreferencias';

export const metadata: Metadata = {
  title: 'ML-ING — Ingeniería de Software, ML e IA en español',
  description:
    'Rutas de aprendizaje para quienes ya programan: síntesis en español de cada tema, práctica autoevaluable y enlaces verificados para profundizar en fuentes universitarias.',
};

export default function PaginaInicio() {
  const catalogo = getCatalogo();
  const todosLosTemas = catalogo.todosLosTemas();
  const idsTotales = todosLosTemas.map((u) => u.tema.id);
  const totalRecursosUnicos = construirBiblioteca(catalogo).length;
  const totalMinutos = todosLosTemas.reduce((n, u) => n + (u.tema.minutosEstimados ?? 0), 0);

  const indiceContinuar = todosLosTemas.map(({tema, modulo, ruta}) => ({
    id: tema.id,
    titulo: tema.titulo,
    rutaNombre: ruta.nombre,
    moduloNombre: modulo.nombre,
    minutosEstimados: tema.minutosEstimados,
  }));

  return (
    <Section variant="transparent" padding={6} maxWidth={960}>
      <VStack gap={6}>
        <VStack gap={3}>
          <Heading level={1} textWrap="balance">
            Aprende Ingeniería de Software, ML e IA
          </Heading>
          <Text type="large" textWrap="pretty">
            Cada tema empieza con una síntesis clara y práctica en español: lo esencial para
            entenderlo y usarlo. Si quieres profundizar, enlaza a las fuentes originales de
            universidades y autores de referencia (normalmente en inglés). Aprender lo simple
            primero, profundizar solo si quieres.
          </Text>
          <Text type="supporting" color="secondary">
            {pluralizar(catalogo.rutas.length, 'ruta', 'rutas')} ·{' '}
            {pluralizar(todosLosTemas.length, 'tema', 'temas')} ·{' '}
            {pluralizar(totalRecursosUnicos, 'recurso único', 'recursos únicos')}
            {totalMinutos > 0 ? ` · ≈ ${formatearDuracion(totalMinutos)} de estudio` : ''} · Tu
            progreso se guarda solo en este navegador (sin cuentas ni rastreo).
          </Text>
          <HStack gap={2} wrap="wrap">
            <Button
              label="Buscar en el catálogo"
              variant="secondary"
              size="sm"
              icon={<Icon icon="search" size="sm" />}
              href="/buscar"
            />
            <Button
              label={`Biblioteca de recursos (${totalRecursosUnicos})`}
              variant="secondary"
              size="sm"
              href="/recursos"
            />
            <PanelProgresoPreferencias variant="ghost" size="sm" />
          </HStack>
        </VStack>

        <ContinuarEstudio temas={indiceContinuar} />

        <AvanceTemas label="Tu avance total" temaIds={idsTotales} />

        {catalogo.areas.map((area, indiceArea) => (
          <VStack key={area.id} gap={3}>
            {indiceArea > 0 && <Divider />}
            <VStack gap={1}>
              <Heading level={2}>{area.nombre}</Heading>
              <Text color="secondary" textWrap="pretty">
                {area.descripcion}
              </Text>
            </VStack>
            {area.pathIds.length === 0 ? (
              <Text>Rutas en preparación para esta área.</Text>
            ) : (
              <List hasDividers edge="outset">
                {area.pathIds.map((pathId) => {
                  const ruta = catalogo.rutaPorId.get(pathId);
                  if (!ruta) return null;
                  const temasRuta = ruta.modulos.flatMap((m) => m.temas);
                  const idsTemas = temasRuta.map((t) => t.id);
                  const minutosRuta = temasRuta.reduce(
                    (n, t) => n + (t.minutosEstimados ?? 0),
                    0,
                  );
                  const nModulos = ruta.modulos.length;
                  return (
                    <ListItem
                      key={ruta.id}
                      itemKey={ruta.id}
                      href={`/rutas/${ruta.id}`}
                      label={
                        <HStack gap={2} vAlign="center" wrap="wrap">
                          <Text weight="medium">{ruta.nombre}</Text>
                          {ruta.isProvisional && <Badge variant="warning" label="Provisional" />}
                        </HStack>
                      }
                      description={
                        <VStack gap={2}>
                          <Text type="supporting" color="secondary" textWrap="pretty">
                            {ruta.descripcion}
                          </Text>
                          <AvanceTemas label={`Avance en ${ruta.nombre}`} temaIds={idsTemas} />
                        </VStack>
                      }
                      endContent={
                        <Text type="supporting" color="secondary">
                          {pluralizar(nModulos, 'módulo', 'módulos')} ·{' '}
                          {pluralizar(idsTemas.length, 'tema', 'temas')}
                          {minutosRuta > 0 ? ` · ≈ ${formatearDuracion(minutosRuta)}` : ''}
                        </Text>
                      }
                    />
                  );
                })}
              </List>
            )}
          </VStack>
        ))}
      </VStack>
    </Section>
  );
}

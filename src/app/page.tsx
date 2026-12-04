// Panel de inicio: propuesta editorial, salto rápido Ctrl+K, continuar estudio
// con racha, avance global y galería interactiva de las 4 rutas.
import type {Metadata} from 'next';
import {Heading, Text} from '@astryxdesign/core/Text';
import {VStack} from '@astryxdesign/core/Layout';
import {Section} from '@astryxdesign/core/Section';
import {Divider} from '@astryxdesign/core/Divider';
import {getCatalogo} from '@/content/load';
import {construirBiblioteca} from '@/content/recursos';
import {formatearDuracion, pluralizar} from '@/content/formato';
import {AvanceTemas} from '@/components/AvanceTemas';
import {ContinuarEstudio} from '@/components/ContinuarEstudio';
import {
  TarjetasRutasInicio,
  type AreaFiltroResumen,
  type RutaTarjetaResumen,
} from '@/components/TarjetasRutasInicio';

export const metadata: Metadata = {
  title: 'ML-ING — Ingeniería de Software, ML e IA en español',
  description:
    'Rutas de aprendizaje para quienes ya programan: síntesis en español de cada tema, práctica interactiva y enlaces verificados para profundizar en fuentes universitarias.',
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

  const areasFiltro: AreaFiltroResumen[] = catalogo.areas
    .filter((a) => a.pathIds.length > 0)
    .map((area) => ({
      id: area.id,
      nombre: area.nombre,
      rutasCount: area.pathIds.length,
    }));

  const rutasTarjetas: RutaTarjetaResumen[] = catalogo.areas.flatMap((area) =>
    area.pathIds.flatMap((pathId) => {
      const ruta = catalogo.rutaPorId.get(pathId);
      if (!ruta) return [];
      const temasRuta = ruta.modulos.flatMap((m) => m.temas);
      return [
        {
          id: ruta.id,
          nombre: ruta.nombre,
          descripcion: ruta.descripcion,
          areaId: area.id,
          areaNombre: area.nombre,
          modulosCount: ruta.modulos.length,
          temaIds: temasRuta.map((t) => t.id),
          minutosTotales: temasRuta.reduce((n, t) => n + (t.minutosEstimados ?? 0), 0),
          isProvisional: ruta.isProvisional,
        },
      ];
    }),
  );

  return (
    <Section variant="transparent" padding={6} maxWidth={1040}>
      <VStack gap={6}>
        <VStack gap={3}>
          <Heading level={1} type="display-3" textWrap="balance">
            Aprende Ingeniería de Software, ML e IA
          </Heading>
          <Text type="large" color="secondary" textWrap="pretty">
            Síntesis claras en español, preguntas socráticas (0–5), práctica comprobable paso a paso
            y enlaces verificados a las fuentes universitarias originales.
          </Text>
          <Text type="supporting" color="secondary" hasTabularNumbers>
            {pluralizar(catalogo.rutas.length, 'ruta', 'rutas')} ·{' '}
            {pluralizar(todosLosTemas.length, 'tema', 'temas')} ·{' '}
            {pluralizar(totalRecursosUnicos, 'recurso verificado', 'recursos verificados')}
            {totalMinutos > 0 ? ` · ≈ ${formatearDuracion(totalMinutos)} de estudio` : ''} ·
            Progreso 100% local en tu navegador.
          </Text>
        </VStack>

        <ContinuarEstudio temas={indiceContinuar} />

        <AvanceTemas label="Tu avance total" temaIds={idsTotales} />

        <Divider />

        <TarjetasRutasInicio areas={areasFiltro} rutas={rutasTarjetas} />
      </VStack>
    </Section>
  );
}

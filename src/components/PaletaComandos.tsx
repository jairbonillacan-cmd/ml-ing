// Paleta de comandos global (Ctrl+K / ⌘K) construida sobre CommandPalette de
// Astryx: permite saltar al instante a cualquiera de los 188 temas, las 4 rutas,
// vistas principales o cambiar de tema visual y modo claro/oscuro sin salir del
// teclado.
'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {useRouter} from 'next/navigation';
import {CommandPalette, CommandPaletteInput} from '@astryxdesign/core/CommandPalette';
import type {SearchSource, SearchableItem} from '@astryxdesign/core/Typeahead';
import {Button} from '@astryxdesign/core/Button';
import {Icon} from '@astryxdesign/core/Icon';
import {Kbd} from '@astryxdesign/core/Kbd';
import {HStack, VStack} from '@astryxdesign/core/Layout';
import {StatusDot} from '@astryxdesign/core/StatusDot';
import {Text} from '@astryxdesign/core/Text';
import {useToast} from '@astryxdesign/core/Toast';
import {normalizarTexto, palabrasDeConsulta} from '@/content/busqueda';
import {useProgreso} from '@/progress/ProgressContext';
import {
  OPCIONES_TEMA_VISUAL,
  useModoColor,
  type ModoColor,
} from '@/progress/ColorModeContext';
import type {ThemeSlug} from '../../astryx-themes';

export interface ComandoRutaResumen {
  id: string;
  nombre: string;
  areaNombre: string;
  totalTemas: number;
}

export interface ComandoTemaResumen {
  id: string;
  titulo: string;
  rutaNombre: string;
  moduloNombre: string;
}

type AccionComando =
  | {tipo: 'navegar'; href: string}
  | {tipo: 'tema-visual'; slug: ThemeSlug; nombre: string}
  | {tipo: 'modo-color'; modo: ModoColor; nombre: string};

type ItemComando = SearchableItem<{
  group: string;
  subtitulo?: string;
  temaId?: string;
  textoBusqueda: string;
  accion: AccionComando;
}>;

interface ValorPaleta {
  abrir(): void;
}

const SIMBOLO_PALETA = Symbol.for('ml-ing.PaletaComandos.v1');
const globalPaleta = globalThis as Record<
  symbol,
  ReturnType<typeof createContext<ValorPaleta | null>> | undefined
>;
const ContextoPaleta =
  globalPaleta[SIMBOLO_PALETA] ??
  (globalPaleta[SIMBOLO_PALETA] = createContext<ValorPaleta | null>(null));

export function PaletaComandosProvider({
  rutas,
  temas,
  children,
}: {
  rutas: ComandoRutaResumen[];
  temas: ComandoTemaResumen[];
  children: ReactNode;
}) {
  const [abierta, setAbierta] = useState(false);
  const router = useRouter();
  const {temaCompletado} = useProgreso();
  const {cambiarTema, cambiarModo} = useModoColor();
  const toast = useToast();

  // Atajo global Ctrl+K / ⌘K.
  useEffect(() => {
    const alPresionar = (evento: KeyboardEvent) => {
      if ((evento.metaKey || evento.ctrlKey) && evento.key.toLowerCase() === 'k') {
        evento.preventDefault();
        setAbierta((actual) => !actual);
      }
    };
    window.addEventListener('keydown', alPresionar);
    return () => window.removeEventListener('keydown', alPresionar);
  }, []);

  const todosLosItems = useMemo<ItemComando[]>(() => {
    const navegacion: ItemComando[] = [
      {
        id: 'nav:inicio',
        label: 'Ir al inicio',
        auxiliaryData: {
          group: 'Navegación',
          subtitulo: 'Panel principal, rutas y progreso',
          textoBusqueda: normalizarTexto('inicio home panel progreso rutas'),
          accion: {tipo: 'navegar', href: '/'},
        },
      },
      {
        id: 'nav:estudiar',
        label: 'Centro de estudio socrático (0–5)',
        auxiliaryData: {
          group: 'Navegación',
          subtitulo: 'Repaso espaciado, mapa de dominio y práctica guiada',
          textoBusqueda: normalizarTexto('estudiar socratico tutor repaso espaciado quiz diagnostico 0 5'),
          accion: {tipo: 'navegar', href: '/estudiar'},
        },
      },
      {
        id: 'nav:buscar',
        label: 'Búsqueda avanzada en el catálogo',
        auxiliaryData: {
          group: 'Navegación',
          subtitulo: 'Buscar en resúmenes, ideas clave y recursos',
          textoBusqueda: normalizarTexto('buscar busqueda catalogo temas recursos'),
          accion: {tipo: 'navegar', href: '/buscar'},
        },
      },
      {
        id: 'nav:recursos',
        label: 'Biblioteca de recursos universitarios',
        auxiliaryData: {
          group: 'Navegación',
          subtitulo: 'Filtrar cursos, libros y guías por tipo, rol e idioma',
          textoBusqueda: normalizarTexto('biblioteca recursos universidades libros cursos'),
          accion: {tipo: 'navegar', href: '/recursos'},
        },
      },
    ];

    const itemsRutas: ItemComando[] = rutas.map((r) => ({
      id: `ruta:${r.id}`,
      label: r.nombre,
      auxiliaryData: {
        group: 'Rutas de aprendizaje',
        subtitulo: `${r.areaNombre} · ${r.totalTemas} temas`,
        textoBusqueda: normalizarTexto(`${r.nombre} ${r.areaNombre} ruta`),
        accion: {tipo: 'navegar', href: `/rutas/${r.id}`},
      },
    }));

    const itemsTemas: ItemComando[] = temas.map((t) => ({
      id: `tema:${t.id}`,
      label: t.titulo,
      auxiliaryData: {
        group: 'Temas',
        subtitulo: `${t.rutaNombre} · ${t.moduloNombre}`,
        temaId: t.id,
        textoBusqueda: normalizarTexto(`${t.titulo} ${t.rutaNombre} ${t.moduloNombre}`),
        accion: {tipo: 'navegar', href: `/temas/${t.id}`},
      },
    }));

    const itemsApariencia: ItemComando[] = [
      ...OPCIONES_TEMA_VISUAL.map((opcion) => ({
        id: `tema-visual:${opcion.slug}`,
        label: `Cambiar tema a ${opcion.nombre}`,
        auxiliaryData: {
          group: 'Apariencia',
          subtitulo: opcion.descripcion,
          textoBusqueda: normalizarTexto(`tema apariencia color ${opcion.nombre} ${opcion.slug}`),
          accion: {tipo: 'tema-visual' as const, slug: opcion.slug, nombre: opcion.nombre},
        },
      })),
      {
        id: 'modo:dark',
        label: 'Activar modo oscuro',
        auxiliaryData: {
          group: 'Apariencia',
          subtitulo: 'Fijar esquema oscuro en ML-ING',
          textoBusqueda: normalizarTexto('modo oscuro dark apariencia'),
          accion: {tipo: 'modo-color', modo: 'dark', nombre: 'Modo oscuro'},
        },
      },
      {
        id: 'modo:light',
        label: 'Activar modo claro',
        auxiliaryData: {
          group: 'Apariencia',
          subtitulo: 'Fijar esquema claro en ML-ING',
          textoBusqueda: normalizarTexto('modo claro light apariencia'),
          accion: {tipo: 'modo-color', modo: 'light', nombre: 'Modo claro'},
        },
      },
      {
        id: 'modo:system',
        label: 'Seguir modo del sistema',
        auxiliaryData: {
          group: 'Apariencia',
          subtitulo: 'Adaptarse automáticamente a tu sistema operativo',
          textoBusqueda: normalizarTexto('modo sistema automatico apariencia'),
          accion: {tipo: 'modo-color', modo: 'system', nombre: 'Automático (sistema)'},
        },
      },
    ];

    return [...navegacion, ...itemsRutas, ...itemsTemas, ...itemsApariencia];
  }, [rutas, temas]);

  const porId = useMemo(
    () => new Map(todosLosItems.map((item) => [item.id, item])),
    [todosLosItems],
  );

  const destacados = useMemo(
    () =>
      todosLosItems.filter(
        (item) =>
          item.auxiliaryData?.group === 'Navegación' ||
          item.auxiliaryData?.group === 'Rutas de aprendizaje' ||
          item.id === 'tema-visual:stone' ||
          item.id === 'tema-visual:matcha' ||
          item.id === 'modo:dark',
      ),
    [todosLosItems],
  );

  const searchSource = useMemo<SearchSource<ItemComando>>(
    () => ({
      bootstrap() {
        return destacados;
      },
      search(query: string) {
        const palabras = palabrasDeConsulta(query);
        if (palabras.length === 0) return destacados;
        const coincidencias: {item: ItemComando; puntaje: number}[] = [];
        for (const item of todosLosItems) {
          const texto = item.auxiliaryData?.textoBusqueda ?? normalizarTexto(item.label);
          if (!palabras.every((p) => texto.includes(p))) continue;
          const tituloNorm = normalizarTexto(item.label);
          let puntaje = 0;
          for (const p of palabras) {
            puntaje += tituloNorm.includes(p) ? 3 : 1;
          }
          coincidencias.push({item, puntaje});
        }
        return coincidencias
          .sort((a, b) => b.puntaje - a.puntaje)
          .slice(0, 24)
          .map((c) => c.item);
      },
    }),
    [destacados, todosLosItems],
  );

  const alSeleccionar = useCallback(
    (id: string) => {
      const item = porId.get(id);
      if (!item?.auxiliaryData) return;
      setAbierta(false);
      const {accion} = item.auxiliaryData;
      if (accion.tipo === 'navegar') {
        router.push(accion.href);
      } else if (accion.tipo === 'tema-visual') {
        cambiarTema(accion.slug);
        toast({
          body: `Tema cambiado a ${accion.nombre}`,
          uniqueID: 'cambio-tema',
        });
      } else if (accion.tipo === 'modo-color') {
        cambiarModo(accion.modo);
        toast({
          body: `Esquema de color: ${accion.nombre}`,
          uniqueID: 'cambio-modo',
        });
      }
    },
    [porId, router, cambiarTema, cambiarModo, toast],
  );

  const abrir = useCallback(() => setAbierta(true), []);
  const valor = useMemo<ValorPaleta>(() => ({abrir}), [abrir]);

  return (
    <ContextoPaleta.Provider value={valor}>
      {children}
      <CommandPalette
        isOpen={abierta}
        onOpenChange={setAbierta}
        searchSource={searchSource}
        onValueChange={alSeleccionar}
        label="Paleta de comandos y salto rápido"
        emptySearchText="Sin coincidencias. Prueba con otro tema, ruta o comando."
        input={
          <CommandPaletteInput
            label="Buscar temas, rutas o acciones"
            placeholder="Salta a un tema, ruta o cambia de tema visual…"
            endContent={<Kbd keys="esc" />}
          />
        }
        renderItem={(item: ItemComando) => {
          const completado = item.auxiliaryData?.temaId
            ? temaCompletado(item.auxiliaryData.temaId)
            : false;
          return (
            <HStack hAlign="between" vAlign="center" gap={3} width="100%">
              <VStack gap={0.5}>
                <Text weight="medium">{item.label}</Text>
                {item.auxiliaryData?.subtitulo && (
                  <Text type="supporting" color="secondary">
                    {item.auxiliaryData.subtitulo}
                  </Text>
                )}
              </VStack>
              {completado && <StatusDot variant="success" label="Tema completado" />}
            </HStack>
          );
        }}
      />
    </ContextoPaleta.Provider>
  );
}

export function usePaletaComandos(): ValorPaleta {
  return useContext(ContextoPaleta) ?? {abrir() {}};
}

export function BotonPaletaComandos({
  label = 'Salto rápido',
  variant = 'secondary',
  size = 'sm',
  width,
}: {
  label?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  width?: number | string;
}) {
  const {abrir} = usePaletaComandos();
  return (
    <Button
      label={label}
      variant={variant}
      size={size}
      width={width}
      icon={<Icon icon="search" size="sm" />}
      onClick={abrir}
    >
      <HStack gap={2} vAlign="center" hAlign="between" width="100%">
        <Text color="inherit">{label}</Text>
        <Kbd keys="mod+k" />
      </HStack>
    </Button>
  );
}

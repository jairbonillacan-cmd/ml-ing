// Diálogo de progreso local y preferencias montado a nivel raíz (fuera del
// SideNav para que no se desmonte al cambiar el tamaño de la ventana):
// - Selector en vivo de tema visual oficial de Astryx (Stone, Matcha, Butter, Neutral)
// - Selector de esquema de color (Sistema / Claro / Oscuro)
// - Exportación, importación combinable (FileInput) y reinicio con AlertDialog
'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Dialog, DialogHeader} from '@astryxdesign/core/Dialog';
import {AlertDialog} from '@astryxdesign/core/AlertDialog';
import {Banner} from '@astryxdesign/core/Banner';
import {Divider} from '@astryxdesign/core/Divider';
import {FileInput} from '@astryxdesign/core/FileInput';
import {Icon} from '@astryxdesign/core/Icon';
import {VStack, HStack} from '@astryxdesign/core/Layout';
import {Heading, Text} from '@astryxdesign/core/Text';
import {RadioList, RadioListItem} from '@astryxdesign/core/RadioList';
import {useToast} from '@astryxdesign/core/Toast';
import {useProgreso} from '@/progress/ProgressContext';
import {
  OPCIONES_TEMA_VISUAL,
  useModoColor,
  type ModoColor,
} from '@/progress/ColorModeContext';
import {useEstudio} from '@/progress/StudyContext';
import {useSocratico} from '@/progress/SocraticContext';
import {parsearProgreso, progresoVacio, serializarProgreso} from '@/progress/model';
import {pluralizar} from '@/content/formato';
import type {ThemeSlug} from '../../astryx-themes';

interface EstadoImportacion {
  tipo: 'success' | 'error';
  titulo: string;
  descripcion: string;
}

interface ValorPreferenciasDialog {
  abrir(): void;
}

const SIMBOLO_PREFS = Symbol.for('ml-ing.PreferenciasDialog.v1');
const globalPrefs = globalThis as Record<
  symbol,
  ReturnType<typeof createContext<ValorPreferenciasDialog | null>> | undefined
>;
const ContextoPreferencias =
  globalPrefs[SIMBOLO_PREFS] ??
  (globalPrefs[SIMBOLO_PREFS] = createContext<ValorPreferenciasDialog | null>(null));

export function PreferenciasDialogProvider({children}: {children: ReactNode}) {
  const [abierto, setAbierto] = useState(false);
  const [confirmandoReinicio, setConfirmandoReinicio] = useState(false);
  const [archivoImportado, setArchivoImportado] = useState<File | null>(null);
  const [aviso, setAviso] = useState<EstadoImportacion | null>(null);

  const {progress, importarProgreso, reiniciarProgreso} = useProgreso();
  const {study, reiniciarEstudio} = useEstudio();
  const {socratic, reiniciarSocratico} = useSocratico();
  const {modo, sistemaActual, tema, cambiarModo, cambiarTema} = useModoColor();
  const toast = useToast();

  const completadosCount = Object.keys(progress?.completados ?? {}).length;
  const hayDatosLocales =
    completadosCount > 0 ||
    Object.keys(study.notas).length > 0 ||
    Object.keys(study.pasosMarcados).length > 0 ||
    Object.keys(socratic.temas).length > 0;

  const abrir = useCallback(() => {
    setAviso(null);
    setAbierto(true);
  }, []);

  const valor = useMemo<ValorPreferenciasDialog>(() => ({abrir}), [abrir]);

  const exportarJson = () => {
    const estado = progress ?? progresoVacio();
    const contenido = serializarProgreso(estado);
    const blob = new Blob([contenido], {type: 'application/json;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const fecha = new Date().toISOString().slice(0, 10);
    const enlace = document.createElement('a');
    enlace.href = url;
    enlace.download = `ml-ing-progreso-${fecha}.json`;
    enlace.click();
    URL.revokeObjectURL(url);
    setAviso({
      tipo: 'success',
      titulo: 'Respaldo descargado',
      descripcion: `Se exportó tu avance (${pluralizar(completadosCount, 'tema completado', 'temas completados')}).`,
    });
    toast({body: 'Respaldo JSON descargado', uniqueID: 'respaldo-json'});
  };

  const alCambiarArchivo = async (entrada: File | File[] | null) => {
    const archivo = Array.isArray(entrada) ? (entrada[0] ?? null) : entrada;
    setArchivoImportado(archivo);
    if (!archivo) return;

    try {
      const texto = await archivo.text();
      const bruto = JSON.parse(texto) as unknown;
      const parseado = parsearProgreso(bruto);
      if (!parseado) {
        setAviso({
          tipo: 'error',
          titulo: 'Archivo no reconocido',
          descripcion:
            'El JSON no tiene el formato de respaldo de ML-ING (versión 1). No se modificó tu progreso.',
        });
        setArchivoImportado(null);
        return;
      }
      const importados = Object.keys(parseado.completados).length;
      importarProgreso(parseado, 'combinar');
      setAviso({
        tipo: 'success',
        titulo: 'Progreso combinado',
        descripcion: `Se importaron ${pluralizar(importados, 'tema', 'temas')} y se combinaron con tu avance actual sin perder registros.`,
      });
      toast({
        body: `Progreso combinado (${pluralizar(importados, 'tema', 'temas')})`,
        uniqueID: 'importar-json',
      });
      setArchivoImportado(null);
    } catch {
      setAviso({
        tipo: 'error',
        titulo: 'No se pudo leer el archivo',
        descripcion: 'Comprueba que sea un archivo JSON válido exportado desde ML-ING.',
      });
      setArchivoImportado(null);
    }
  };

  return (
    <ContextoPreferencias.Provider value={valor}>
      {children}

      <Dialog
        isOpen={abierto}
        onOpenChange={(nuevoEstado) => {
          setAbierto(nuevoEstado);
          if (!nuevoEstado) {
            setAviso(null);
            setArchivoImportado(null);
          }
        }}
        purpose="form"
        width={520}
        maxHeight="85dvh"
        padding={5}
      >
        <VStack gap={4}>
          <DialogHeader
            title="Progreso y ajustes"
            subtitle="Todo se guarda solo en este navegador; nada sale de tu dispositivo."
            onOpenChange={setAbierto}
          />

          {aviso && (
            <Banner
              status={aviso.tipo}
              title={aviso.titulo}
              description={aviso.descripcion}
              isDismissable
              dismissLabel="Cerrar aviso"
              onDismiss={() => setAviso(null)}
            />
          )}

          <VStack gap={3}>
            <Heading level={3}>Apariencia</Heading>
            <RadioList
              label="Tema visual"
              description="Cambia la paleta y tipografía al instante en toda la app."
              value={tema}
              onChange={(valorTema) => {
                const slug = valorTema as ThemeSlug;
                cambiarTema(slug);
                const opcion = OPCIONES_TEMA_VISUAL.find((o) => o.slug === slug);
                if (opcion) {
                  toast({body: `Tema: ${opcion.nombre}`, uniqueID: 'cambio-tema'});
                }
              }}
            >
              {OPCIONES_TEMA_VISUAL.map((opcion) => (
                <RadioListItem
                  key={opcion.slug}
                  value={opcion.slug}
                  label={opcion.nombre}
                  description={opcion.descripcion}
                />
              ))}
            </RadioList>

            <RadioList
              label="Esquema de color"
              orientation="horizontal"
              value={modo}
              onChange={(valorModo) => cambiarModo(valorModo as ModoColor)}
            >
              <RadioListItem
                value="system"
                label={`Sistema (${sistemaActual === 'dark' ? 'oscuro' : 'claro'})`}
              />
              <RadioListItem value="light" label="Claro" />
              <RadioListItem value="dark" label="Oscuro" />
            </RadioList>
          </VStack>

          <Divider />

          <VStack gap={3}>
            <Heading level={3}>Respaldo de progreso local</Heading>
            <Text type="supporting" color="secondary">
              Llevas {pluralizar(completadosCount, 'tema completado', 'temas completados')} en este
              navegador. Exporta un archivo JSON para mover tu avance a otro equipo o restaurarlo
              después.
            </Text>

            <HStack gap={2} wrap="wrap">
              <Button
                label="Exportar respaldo (.json)"
                variant="secondary"
                size="sm"
                onClick={exportarJson}
              />
              <Button
                label="Reiniciar progreso"
                variant="destructive"
                size="sm"
                isDisabled={!hayDatosLocales}
                onClick={() => setConfirmandoReinicio(true)}
              />
            </HStack>

            <FileInput
              label="Importar y combinar respaldo (.json)"
              description="Selecciona un respaldo exportado desde ML-ING para sumar su avance al tuyo."
              accept="application/json,.json"
              placeholder="Elegir archivo JSON"
              value={archivoImportado}
              onChange={(files) => {
                void alCambiarArchivo(files);
              }}
              width="100%"
            />
          </VStack>
        </VStack>
      </Dialog>

      <AlertDialog
        isOpen={confirmandoReinicio}
        onOpenChange={setConfirmandoReinicio}
        title="¿Reiniciar todo tu progreso local?"
        description={`Se borrarán ${pluralizar(completadosCount, 'tema completado', 'temas completados')}, los mapas de dominio socrático, las casillas de práctica y tus notas locales. Si quieres conservar tu avance, exporta un respaldo antes.`}
        cancelLabel="Cancelar"
        actionLabel="Sí, reiniciar"
        actionVariant="destructive"
        onAction={() => {
          reiniciarProgreso();
          reiniciarEstudio();
          reiniciarSocratico();
          setConfirmandoReinicio(false);
          setAviso({
            tipo: 'success',
            titulo: 'Progreso reiniciado',
            descripcion: 'Todos los temas, prácticas y mapas volvieron a estado inicial.',
          });
          toast({body: 'Progreso local reiniciado', uniqueID: 'reinicio-progreso'});
        }}
      />
    </ContextoPreferencias.Provider>
  );
}

export function PanelProgresoPreferencias({
  variant = 'ghost',
  size = 'sm',
  width,
}: {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  width?: number | string;
}) {
  const ctx = useContext(ContextoPreferencias);
  return (
    <Button
      label="Progreso y ajustes"
      variant={variant}
      size={size}
      width={width}
      icon={<Icon icon="wrench" size="sm" />}
      onClick={() => ctx?.abrir()}
    />
  );
}

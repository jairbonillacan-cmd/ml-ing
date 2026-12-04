// Diálogo de progreso local y preferencias: respaldar/importar progreso JSON
// con FileInput de Astryx, reiniciar con confirmación explícita (AlertDialog)
// y elegir esquema de color (tres estados en superficie de ajustes).
'use client';

import {useState} from 'react';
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
import {useProgreso} from '@/progress/ProgressContext';
import {useModoColor, type ModoColor} from '@/progress/ColorModeContext';
import {parsearProgreso, progresoVacio, serializarProgreso} from '@/progress/model';
import {pluralizar} from '@/content/formato';

interface EstadoImportacion {
  tipo: 'success' | 'error';
  titulo: string;
  descripcion: string;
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
  const [abierto, setAbierto] = useState(false);
  const [confirmandoReinicio, setConfirmandoReinicio] = useState(false);
  const [archivoImportado, setArchivoImportado] = useState<File | null>(null);
  const [aviso, setAviso] = useState<EstadoImportacion | null>(null);

  const {progress, importarProgreso, reiniciarProgreso} = useProgreso();
  const {modo, sistemaActual, cambiarModo} = useModoColor();

  const completadosCount = Object.keys(progress?.completados ?? {}).length;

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
    <>
      <Button
        label="Progreso y ajustes"
        variant={variant}
        size={size}
        width={width}
        icon={<Icon icon="wrench" size="sm" />}
        onClick={() => {
          setAviso(null);
          setAbierto(true);
        }}
      />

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
        width={480}
        maxHeight="85dvh"
        padding={4}
      >
        <VStack gap={3}>
          <DialogHeader
            title="Progreso y preferencias"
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
            <Heading level={3}>Respaldo de progreso local</Heading>
            <Text type="supporting" color="secondary">
              Llevas {pluralizar(completadosCount, 'tema completado', 'temas completados')} en este
              navegador. Puedes exportar un respaldo JSON para mover tu avance a otro dispositivo o
              combinarlo después sin perder datos.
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
                isDisabled={completadosCount === 0}
                onClick={() => setConfirmandoReinicio(true)}
              />
            </HStack>

            <FileInput
              label="Importar y combinar respaldo (.json)"
              description="Selecciona un archivo exportado desde ML-ING para sumar su avance al tuyo."
              accept="application/json,.json"
              placeholder="Elegir archivo JSON"
              value={archivoImportado}
              onChange={(files) => {
                void alCambiarArchivo(files);
              }}
              width="100%"
            />
          </VStack>

          <Divider />

          <VStack gap={2}>
            <RadioList
              label="Esquema de color"
              description="Por defecto ML-ING sigue la preferencia de tu sistema operativo."
              value={modo}
              onChange={(valor) => cambiarModo(valor as ModoColor)}
            >
              <RadioListItem
                value="system"
                label={`Seguir al sistema (actualmente ${sistemaActual === 'dark' ? 'oscuro' : 'claro'})`}
              />
              <RadioListItem value="light" label="Claro" />
              <RadioListItem value="dark" label="Oscuro" />
            </RadioList>
          </VStack>
        </VStack>
      </Dialog>

      <AlertDialog
        isOpen={confirmandoReinicio}
        onOpenChange={setConfirmandoReinicio}
        title="¿Reiniciar todo tu progreso local?"
        description={`Se desmarcarán ${pluralizar(completadosCount, 'tema completado', 'temas completados')} en este navegador. Si quieres conservarlos, exporta un respaldo antes.`}
        cancelLabel="Cancelar"
        actionLabel="Sí, reiniciar"
        actionVariant="destructive"
        onAction={() => {
          reiniciarProgreso();
          setConfirmandoReinicio(false);
          setAviso({
            tipo: 'success',
            titulo: 'Progreso reiniciado',
            descripcion: 'Todos los temas volvieron a estado pendiente.',
          });
        }}
      />
    </>
  );
}

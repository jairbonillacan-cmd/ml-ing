// Persistencia del progreso en localStorage (local-first, sin backend).
// Solo se usa desde el cliente; el provider la llama tras montar.
import {
  parsearProgreso,
  serializarProgreso,
  type ProgressState,
} from './model';

export const CLAVE_ALMACENAMIENTO = 'ml-ing.progress.v1';

function obtenerLocalStorage(): Storage | null {
  try {
    if (typeof window === 'undefined') return null;
    return window.localStorage;
  } catch {
    // Modo privado / storage bloqueado: el progreso vive solo en memoria.
    return null;
  }
}

export function cargarProgreso(): ProgressState | null {
  const storage = obtenerLocalStorage();
  if (!storage) return null;
  try {
    const bruto = storage.getItem(CLAVE_ALMACENAMIENTO);
    if (!bruto) return null;
    return parsearProgreso(JSON.parse(bruto) as unknown);
  } catch {
    return null;
  }
}

export function guardarProgreso(estado: ProgressState): void {
  const storage = obtenerLocalStorage();
  if (!storage) return;
  try {
    storage.setItem(CLAVE_ALMACENAMIENTO, serializarProgreso(estado));
  } catch {
    // Cuota llena / storage bloqueado: se ignora; la app sigue funcionando.
  }
}

export function borrarProgreso(): void {
  const storage = obtenerLocalStorage();
  if (!storage) return;
  try {
    storage.removeItem(CLAVE_ALMACENAMIENTO);
  } catch {
    // Storage bloqueado: se ignora.
  }
}

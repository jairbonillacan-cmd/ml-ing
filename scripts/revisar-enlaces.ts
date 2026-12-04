// Revisa los enlaces de un registro de verificación: abre cada URL y reporta su
// código HTTP. No modifica ningún archivo. Sirve para el control de calidad
// antes de fusionar contenido y para la revisión trimestral de enlaces.
// Uso: node scripts/revisar-enlaces.ts [registro.json ...]
// (sin argumentos revisa content/verificacion-enlaces.json)
import fs from 'node:fs';
import path from 'node:path';
import {verificacionRegistroSchema} from '../src/content/schema.ts';

const CONCURRENCIA = 6;
const TIMEOUT_MS = 25000;
const AGENTE =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';

interface Resultado {
  url: string;
  estado: number | null;
  detalle: string;
}

async function abrir(url: string): Promise<Resultado> {
  const opciones = {redirect: 'follow' as const, signal: AbortSignal.timeout(TIMEOUT_MS), headers: {'user-agent': AGENTE}};
  try {
    const head = await fetch(url, {...opciones, method: 'HEAD'});
    if (head.status === 200) return {url, estado: 200, detalle: 'HEAD 200'};
    // Algunos sitios no aceptan HEAD: se reintenta con GET sin leer el cuerpo.
    const get = await fetch(url, opciones);
    await get.body?.cancel();
    return {url, estado: get.status, detalle: `HEAD ${head.status}, GET ${get.status}`};
  } catch (error) {
    const causa = (error as {cause?: unknown}).cause ?? error;
    return {url, estado: null, detalle: String(causa).slice(0, 140)};
  }
}

async function main() {
  const argumentos = process.argv.slice(2);
  const archivos = argumentos.length > 0 ? argumentos : [path.join('content', 'verificacion-enlaces.json')];
  const urls = new Set<string>();
  for (const archivo of archivos) {
    const resultado = verificacionRegistroSchema.safeParse(
      JSON.parse(fs.readFileSync(archivo, 'utf8')) as unknown,
    );
    if (!resultado.success) {
      console.error(`${archivo}: registro de verificación inválido`);
      process.exit(1);
    }
    for (const entrada of resultado.data.verificaciones) urls.add(entrada.url);
  }

  const pendientes = [...urls].sort();
  console.log(`Revisando ${pendientes.length} URL únicas de ${archivos.length} archivo(s)…`);
  const resultados: Resultado[] = [];
  let siguiente = 0;
  const trabajador = async () => {
    while (siguiente < pendientes.length) {
      const url = pendientes[siguiente];
      siguiente++;
      const resultado = await abrir(url);
      resultados.push(resultado);
      console.log(`${resultado.estado ?? 'ERR'} ${url}${resultado.estado === 200 ? '' : `  <- ${resultado.detalle}`}`);
    }
  };
  await Promise.all(Array.from({length: CONCURRENCIA}, () => trabajador()));

  const buenos = resultados.filter((r) => r.estado === 200).length;
  const rotos = resultados.filter((r) => r.estado === 404 || r.estado === 410);
  const dudosos = resultados.filter((r) => r.estado !== 200 && !rotos.includes(r));
  console.log(`\n${buenos} responden 200, ${rotos.length} rotos (404 o 410), ${dudosos.length} para revisar a mano.`);
  for (const r of rotos) console.log(`  ROTO ${r.estado} ${r.url}`);
  for (const r of dudosos) console.log(`  REVISAR ${r.estado ?? 'sin respuesta'} ${r.url}  (${r.detalle})`);
  process.exit(rotos.length > 0 ? 1 : 0);
}

main();

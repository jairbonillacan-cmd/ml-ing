// Pruebas de validación del contenido real de content/ y del esquema.
// Si el build no debería compilar, estas pruebas tampoco deben pasar.
import {describe, it, expect} from 'vitest';
import {
  areasFileSchema,
  recursoSchema,
  rutaFileSchema,
  verificacionRegistroSchema,
} from '../src/content/schema';
import {getCatalogo} from '../src/content/load';
import fs from 'node:fs';
import path from 'node:path';

const CONTENT = path.join(process.cwd(), 'content');

function cargarJson(relativo: string): unknown {
  return JSON.parse(fs.readFileSync(path.join(CONTENT, relativo), 'utf8'));
}

describe('catálogo real (content/)', () => {
  const catalogo = getCatalogo();

  it('tiene al menos un área y una ruta', () => {
    expect(catalogo.areas.length).toBeGreaterThanOrEqual(1);
    expect(catalogo.rutas.length).toBeGreaterThanOrEqual(1);
  });

  it('incluye las cuatro rutas planificadas asignadas a sus áreas y sin contenido provisional', () => {
    const idsEsperados = [
      'ruta-ml-ia-programadores',
      'ruta-ia-clasica-refuerzo',
      'ruta-llms-avanzados',
      'ruta-ingenieria-software',
    ];
    for (const id of idsEsperados) {
      const ruta = catalogo.rutaPorId.get(id);
      expect(ruta, `Falta la ruta ${id}`).toBeDefined();
      expect(ruta!.isProvisional).not.toBe(true);
      expect(catalogo.areaDeRuta.has(id), `La ruta ${id} no pertenece a ningún área`).toBe(true);
    }
  });

  it('cada área solo referencia rutas que existen', () => {
    for (const area of catalogo.areas) {
      for (const pathId of area.pathIds) {
        expect(catalogo.rutaPorId.has(pathId)).toBe(true);
      }
    }
  });

  it('los ids de tema son globales y únicos', () => {
    const ids = catalogo.todosLosTemas().map((u) => u.tema.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('cada tema tiene resumen, ideas clave, práctica y al menos un recurso', () => {
    for (const {tema} of catalogo.todosLosTemas()) {
      expect(tema.resumen.length).toBeGreaterThan(20);
      expect(tema.ideasClave.length).toBeGreaterThanOrEqual(2);
      expect(tema.practica.enunciado.length).toBeGreaterThan(10);
      expect(tema.recursos.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('todo recurso verified/partial está en el registro de verificación con la misma fecha', () => {
    const registro = verificacionRegistroSchema.parse(
      cargarJson('verificacion-enlaces.json'),
    );
    const porUrl = new Map(registro.verificaciones.map((v) => [v.url, v]));
    for (const {tema} of catalogo.todosLosTemas()) {
      for (const recurso of tema.recursos) {
        const estado = recurso.verification?.status ?? 'unverified';
        if (estado === 'unverified') continue;
        const entrada = porUrl.get(recurso.url);
        expect(entrada, `${recurso.url} falta en verificacion-enlaces.json`).toBeDefined();
        expect(entrada!.verificadoEn).toBe(recurso.verification!.lastVerified);
      }
    }
  });

  it('los recursos unverified no tienen fecha de verificación ni entrada de registro', () => {
    const registro = verificacionRegistroSchema.parse(
      cargarJson('verificacion-enlaces.json'),
    );
    const urlsRegistradas = new Set(registro.verificaciones.map((v) => v.url));
    for (const {tema} of catalogo.todosLosTemas()) {
      for (const recurso of tema.recursos) {
        const estado = recurso.verification?.status ?? 'unverified';
        if (estado !== 'unverified') continue;
        expect(recurso.verification?.lastVerified).toBeUndefined();
        expect(
          urlsRegistradas.has(recurso.url),
          `${recurso.url} está sin verificar pero figura en el registro`,
        ).toBe(false);
      }
    }
  });
});

describe('esquema de recursos', () => {
  const recursoValido = {
    titulo: 'Recurso',
    url: 'https://example.com/recurso',
    provider: 'Ejemplo',
    kind: 'docs',
    access: 'free',
    license: {spdx: 'MIT'},
    roles: ['depth'],
    verification: {status: 'verified', lastVerified: '2026-12-04'},
  };

  it('acepta un recurso completo del catálogo de investigación', () => {
    expect(recursoSchema.safeParse(recursoValido).success).toBe(true);
  });

  it('exige titulo y url', () => {
    expect(recursoSchema.safeParse({url: 'https://example.com'}).success).toBe(false);
    expect(recursoSchema.safeParse({titulo: 'Sin url'}).success).toBe(false);
  });

  it('verified sin lastVerified es inválido', () => {
    const {verification: _omita, ...sinVerificacion} = recursoValido;
    expect(
      recursoSchema.safeParse({...sinVerificacion, verification: {status: 'verified'}}).success,
    ).toBe(false);
    expect(
      recursoSchema.safeParse({...sinVerificacion, verification: {status: 'partial'}}).success,
    ).toBe(false);
  });

  it('unverified no necesita fecha y verification es opcional', () => {
    expect(
      recursoSchema.safeParse({...recursoValido, verification: {status: 'unverified'}}).success,
    ).toBe(true);
    const {verification: _omita, ...sinVerificacion} = recursoValido;
    expect(recursoSchema.safeParse(sinVerificacion).success).toBe(true);
  });

  it('rechaza valores fuera de los enums (kind, access, roles)', () => {
    expect(recursoSchema.safeParse({...recursoValido, kind: 'podcast'}).success).toBe(false);
    expect(recursoSchema.safeParse({...recursoValido, access: 'gratis'}).success).toBe(false);
    expect(recursoSchema.safeParse({...recursoValido, roles: []}).success).toBe(false);
  });

  it('licencia "no declarada" es válida (regla solo-enlace)', () => {
    expect(
      recursoSchema.safeParse({...recursoValido, license: {spdx: 'no declarada'}}).success,
    ).toBe(true);
  });
});

describe('archivos de contenido cumplen el esquema (directo, sin loader)', () => {
  it('areas.json valida', () => {
    expect(areasFileSchema.safeParse(cargarJson('areas.json')).success).toBe(true);
  });

  it('cada content/rutas/*.json valida como ruta', () => {
    const dir = path.join(CONTENT, 'rutas');
    for (const archivo of fs.readdirSync(dir).filter((f) => f.endsWith('.json'))) {
      const resultado = rutaFileSchema.safeParse(
        cargarJson(path.join('rutas', archivo)),
      );
      expect(resultado.success, `content/rutas/${archivo}: ${JSON.stringify(resultado)}`).toBe(
        true,
      );
    }
  });
});

// Esquema del catálogo de contenido (fuente de verdad de los tipos).
// Los archivos JSON de content/ deben validar contra este esquema; el build
// falla si no. Los campos de recurso siguen la forma acordada con la
// investigación del catálogo universitario (docs/research/): todo opcional
// salvo titulo y url, para que el catálogo real entre sin rehacer el esquema.
import {z} from 'zod';

// ── Recursos de profundización ────────────────────────────────────────────────

export const recursoKindSchema = z.enum([
  'course-video',
  'course-notes',
  'open-book',
  'interactive',
  'bootcamp',
  'docs',
]);
export const recursoAccessSchema = z.enum(['free', 'free-account', 'paid-cert', 'paid']);
export const recursoRoleSchema = z.enum(['summary', 'practice', 'depth']);
export const idiomaSchema = z.enum(['es', 'en', 'otro']);

export const licenciaSchema = z.object({
  // Identificador SPDX (p. ej. "MIT", "BSD-3-Clause") o texto corto si no es
  // estándar; "no declarada" marca licencias no declaradas / todos los
  // derechos reservados.
  spdx: z.string().min(1),
  sourceUrl: z.string().url().optional(),
});

export const verificacionSchema = z.object({
  status: z.enum(['verified', 'partial', 'unverified']),
  lastVerified: z.iso.date().optional(),
});

const recursoBase = z.object({
  titulo: z.string().min(1),
  url: z.string().url(),
  provider: z.string().min(1).optional(),
  kind: recursoKindSchema.optional(),
  access: recursoAccessSchema.optional(),
  license: licenciaSchema.optional(),
  roles: z.array(recursoRoleSchema).min(1).optional(),
  entryPoints: z.string().min(1).optional(),
  verification: verificacionSchema.optional(),
  notes: z.string().min(1).optional(),
  // Campos propios de ML-ING (no vienen del catálogo de investigación):
  idioma: idiomaSchema.optional(),
  descripcion: z.string().min(1).optional(),
});

export const recursoSchema = recursoBase.superRefine((recurso, ctx) => {
  // Un recurso solo se considera verificado (o parcialmente) si quedó
  // registrada la fecha en que alguien comprobó la URL abriéndola.
  if (recurso.verification && recurso.verification.status !== 'unverified') {
    if (!recurso.verification.lastVerified) {
      ctx.addIssue({
        code: 'custom',
        path: ['verification', 'lastVerified'],
        message:
          'Un recurso verified/partial exige lastVerified (fecha en que se comprobó la URL).',
      });
    }
  }
});

// ── Jerarquía: tema → módulo → ruta → área ───────────────────────────────────

export const temaIdSchema = z.string().regex(/^tema-[a-z0-9-]+$/, 'id de tema inválido');
export const moduloIdSchema = z
  .string()
  .regex(/^modulo-[a-z0-9-]+$/, 'id de módulo inválido');
export const rutaIdSchema = z.string().regex(/^ruta-[a-z0-9-]+$/, 'id de ruta inválido');
export const areaIdSchema = z.string().regex(/^area-[a-z0-9-]+$/, 'id de área inválido');

export const practicaSchema = z.object({
  enunciado: z.string().min(1),
  pasos: z.array(z.string().min(1)).min(1).optional(),
});

export const preguntaSocraticaSchema = z.object({
  pregunta: z.string().min(10),
  abogadoDelDiablo: z.string().min(10),
  pista: z.string().min(5).optional(),
  subhabilidad: z.number().int().min(0).optional(),
});

export const temaSchema = z.object({
  id: temaIdSchema,
  titulo: z.string().min(1),
  minutosEstimados: z.number().int().positive().optional(),
  resumen: z.string().min(1),
  ideasClave: z.array(z.string().min(1)).min(2),
  preguntasSocraticas: z.array(preguntaSocraticaSchema).min(1).optional(),
  practica: practicaSchema,
  recursos: z.array(recursoSchema).min(1),
});

export const moduloSchema = z.object({
  id: moduloIdSchema,
  nombre: z.string().min(1),
  descripcion: z.string().min(1),
  temas: z.array(temaSchema).min(1),
});

export const rutaSchema = z.object({
  id: rutaIdSchema,
  nombre: z.string().min(1),
  descripcion: z.string().min(1),
  publico: z.string().min(1).optional(),
  requisitos: z.array(z.string().min(1)).optional(),
  // Marcado provisional: la ruta de ejemplo vive en los propios datos hasta
  // que llegue el catálogo verificado.
  isProvisional: z.boolean().optional(),
  modulos: z.array(moduloSchema).min(1),
});

export const areaSchema = z.object({
  id: areaIdSchema,
  nombre: z.string().min(1),
  descripcion: z.string().min(1),
  pathIds: z.array(z.string().min(1)),
});

export const areasFileSchema = z.object({areas: z.array(areaSchema).min(1)});

export const rutaFileSchema = rutaSchema;

export const verificacionRegistroSchema = z.object({
  verificaciones: z.array(
    z.object({
      url: z.string().url(),
      verificadoEn: z.iso.date(),
      metodo: z.string().min(1),
      status: z.enum(['verified', 'partial']),
    }),
  ),
});

// ── Tipos derivados ──────────────────────────────────────────────────────────

export type Licencia = z.infer<typeof licenciaSchema>;
export type Verificacion = z.infer<typeof verificacionSchema>;
export type Recurso = z.infer<typeof recursoSchema>;
export type PreguntaSocratica = z.infer<typeof preguntaSocraticaSchema>;
export type Tema = z.infer<typeof temaSchema>;
export type Modulo = z.infer<typeof moduloSchema>;
export type Ruta = z.infer<typeof rutaSchema>;
export type Area = z.infer<typeof areaSchema>;
export type VerificacionRegistro = z.infer<typeof verificacionRegistroSchema>;
export type RecursoKind = z.infer<typeof recursoKindSchema>;
export type RecursoAccess = z.infer<typeof recursoAccessSchema>;
export type RecursoRole = z.infer<typeof recursoRoleSchema>;
export type Idioma = z.infer<typeof idiomaSchema>;

// ── Etiquetas de UI (español) ────────────────────────────────────────────────

export const KIND_ETIQUETAS: Record<RecursoKind, string> = {
  'course-video': 'Curso (video)',
  'course-notes': 'Curso (notas)',
  'open-book': 'Libro abierto',
  interactive: 'Interactivo',
  bootcamp: 'Bootcamp',
  docs: 'Documentación',
};

export const ACCESS_ETIQUETAS: Record<RecursoAccess, string> = {
  free: 'Gratuito',
  'free-account': 'Gratuito con cuenta',
  'paid-cert': 'De pago (certificado)',
  paid: 'De pago',
};

export const ROLE_ETIQUETAS: Record<RecursoRole, string> = {
  summary: 'Fuente del resumen',
  practice: 'Ejercicios',
  depth: 'Profundizar',
};

// Regla 1 del catálogo: licencia no declarada / todos los derechos reservados
// → el recurso SOLO se enlaza (nunca se incrusta ni se copia su contenido).
export function esLicenciaNoDeclarada(licencia?: Licencia): boolean {
  if (!licencia) return true;
  const texto = licencia.spdx.trim().toLowerCase();
  return (
    texto === 'no declarada' ||
    texto.includes('todos los derechos') ||
    texto.includes('all rights')
  );
}

// Estado de verificación efectivo de un recurso (absent → unverified).
export function estadoVerificacion(recurso: Recurso): 'verified' | 'partial' | 'unverified' {
  return recurso.verification?.status ?? 'unverified';
}

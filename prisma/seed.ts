import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL no está definida.");
}

const adapter = new PrismaPg({
  connectionString,
});

const prisma = new PrismaClient({
  adapter,
});

const effectiveAt = new Date("2026-10-29T00:00:00-06:00");

const legalDocuments = [
  {
    type: "TERMS_OF_USE" as const,
    slug: "terminos-de-uso",
    title: "Términos de Uso de Talento de Llano",
    version: "0.1",
  },
  {
    type: "PRIVACY_NOTICE" as const,
    slug: "aviso-de-privacidad-integral",
    title: "Aviso de Privacidad Integral de Talento de Llano",
    version: "0.2",
  },
  {
    type: "PRIVACY_NOTICE_SIMPLIFIED" as const,
    slug: "aviso-de-privacidad-simplificado",
    title: "Aviso de Privacidad Simplificado de Talento de Llano",
    version: "0.1",
  },
  {
    type: "CHILD_SAFETY_POLICY" as const,
    slug: "seguridad-y-proteccion-de-menores",
    title: "Política de Seguridad y Protección de Menores",
    version: "0.1",
  },
  {
    type: "MINOR_AUTHORIZATION" as const,
    slug: "autorizacion-representante-legal",
    title:
      "Autorización del Padre, Madre o Representante Legal",
    version: "0.1",
  },
  {
    type: "INSTITUTION_SCOUT_DATA_AGREEMENT" as const,
    slug: "acuerdo-instituciones-visores",
    title:
      "Acuerdo de Uso de Datos y Seguridad para Instituciones y Visores",
    version: "0.1",
  },
];

async function seedLegalDocuments() {
  console.log("⚖️ Cargando catálogo legal de Talento de Llano...");

  for (const item of legalDocuments) {
    const document = await prisma.legalDocument.upsert({
      where: {
        type: item.type,
      },

      update: {
        slug: item.slug,
        title: item.title,
      },

      create: {
        type: item.type,
        slug: item.slug,
        title: item.title,
      },
    });

    const version =
      await prisma.legalDocumentVersion.upsert({
        where: {
          documentId_version: {
            documentId: document.id,
            version: item.version,
          },
        },

        // No modificamos una versión que ya exista.
        // Esto evita cambiar accidentalmente un documento
        // que ya hubiera sido aceptado por usuarios.
        update: {},

        create: {
          documentId: document.id,
          version: item.version,

          effectiveAt,
          publishedAt: null,

          // IMPORTANTE:
          // Se activará cuando carguemos el texto legal exacto.
          isActive: false,

          contentText: null,
          contentHash: null,
        },
      });

    console.log(
      `✅ ${item.type} v${version.version}`,
    );
  }
}

async function main() {
  await seedLegalDocuments();

  console.log("");
  console.log("✅ Seed legal terminado.");
  console.log(
    "ℹ️ Las versiones permanecen INACTIVAS hasta cargar su contenido exacto.",
  );
}

main()
  .catch((error) => {
    console.error("");
    console.error("❌ Error ejecutando el seed:");
    console.error(error);

    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
import "dotenv/config";

import { createHash } from "node:crypto";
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

function sha256(content: string) {
  return createHash("sha256")
    .update(content, "utf8")
    .digest("hex");
}

/* =========================================================
   TÉRMINOS DE USO v0.1
   ========================================================= */

const TERMS_OF_USE_V01 = `
TÉRMINOS DE USO DE TALENTO DE LLANO

Versión 0.1
Fecha: 29 de octubre de 2026
Estado: versión de desarrollo.

1. IDENTIFICACIÓN

Talento de Llano, en adelante "TDL", es una plataforma tecnológica orientada a facilitar la creación de perfiles deportivos, visibilidad de jugadores, descubrimiento de talento, vinculación con instituciones deportivas y publicación de oportunidades relacionadas con el fútbol.

Responsable u operador:
[NOMBRE COMPLETO O RAZÓN SOCIAL PENDIENTE]

Domicilio:
[PENDIENTE]

Correo de contacto:
[PENDIENTE]

2. NATURALEZA DE LA PLATAFORMA

TDL es una plataforma de intermediación tecnológica.

TDL no es un club de fútbol, representante, agente, empleador, federación ni organismo de contratación deportiva.

El uso de TDL no garantiza selección, contratación, ingreso a fuerzas básicas, beca, prueba deportiva ni cualquier otro resultado deportivo.

3. TIPOS DE USUARIO

La plataforma podrá incluir, entre otros:

- jugadores;
- padres, madres o representantes legales;
- visores;
- instituciones deportivas;
- administradores internos de TDL.

4. CUENTAS

Cada cuenta deberá ser utilizada por la persona a quien corresponde.

Queda prohibido:

- compartir credenciales;
- suplantar a otra persona;
- crear identidades falsas;
- proporcionar información deliberadamente falsa;
- utilizar una cuenta para evadir una suspensión.

5. INFORMACIÓN DEL USUARIO

La persona usuaria deberá procurar que los datos proporcionados sean verdaderos, completos y actualizados.

TDL podrá solicitar rectificaciones o verificaciones cuando sea necesario para la seguridad de la plataforma.

6. MENORES DE EDAD

Las cuentas de jugadores menores estarán sujetas a protecciones especiales.

TDL podrá restringir funciones mientras no exista la vinculación y autorización correspondiente de un padre, madre o representante legal.

Durante el MVP, un menor no deberá mantener comunicaciones privadas aisladas con un visor.

7. REPRESENTANTES

La persona que afirme actuar como padre, madre o representante legal deberá contar con facultades suficientes para hacerlo.

La mera selección de una casilla indicando ser representante no constituye por sí sola verificación jurídica.

8. VISORES

Los visores no tendrán acceso automático a jugadores únicamente por crear una cuenta.

En el MVP deberán estar vinculados a una institución deportiva verificada y contar con estado de acceso activo.

9. INSTITUCIONES

TDL podrá verificar instituciones antes de concederles funciones de scouting u oportunidades.

La verificación reduce riesgos, pero no constituye garantía absoluta respecto de todas las acciones futuras de una institución o sus integrantes.

10. SCOUTING

El acceso a perfiles estará sujeto a permisos, estados, relaciones institucionales y autorizaciones aplicables.

Queda prohibido utilizar información obtenida de TDL para:

- vender bases de datos;
- realizar scraping;
- construir bases paralelas;
- contactar menores de forma secreta;
- comercializar datos;
- utilizar datos para finalidades incompatibles con scouting deportivo.

11. CONTENIDO DEL USUARIO

Las personas usuarias conservan los derechos que les correspondan sobre su contenido.

Al cargar fotografías, videos u otro contenido, conceden a TDL únicamente una autorización limitada para almacenar, procesar, adaptar técnicamente, transmitir y mostrar dicho contenido conforme a las funciones solicitadas.

TDL no adquiere propiedad sobre el contenido únicamente por ser cargado a la plataforma.

12. FOTOGRAFÍAS Y VIDEOS

Las fotografías y videos estarán sujetos a permisos de privacidad.

Cuando se trate de menores podrán requerirse autorizaciones adicionales de su representante.

TDL podrá retirar contenido cuando:

- infrinja estos Términos;
- vulnere derechos;
- represente riesgo;
- sea denunciado;
- exista una obligación legal.

13. INTELIGENCIA ARTIFICIAL

Durante el MVP, TDL no utilizará fotografías, videos o perfiles de usuarios para entrenar modelos de inteligencia artificial.

TDL tampoco utilizará una puntuación automática de talento como única decisión significativa sobre una oportunidad deportiva.

14. CONDUCTAS PROHIBIDAS

Queda prohibido:

- acosar;
- amenazar;
- discriminar ilícitamente;
- explotar;
- engañar;
- solicitar contenido sexual;
- intentar grooming;
- solicitar encuentros secretos a menores;
- realizar fraude;
- distribuir malware;
- vulnerar sistemas;
- evadir controles;
- extraer datos masivamente;
- comercializar información obtenida de la plataforma.

15. OPORTUNIDADES DEPORTIVAS

Las oportunidades deberán ser legítimas y corresponder a la institución o persona autorizada que las publique.

TDL podrá suspender oportunidades sospechosas.

La publicación de una oportunidad no garantiza que un jugador sea seleccionado.

16. SEGURIDAD

TDL podrá:

- suspender cuentas;
- revocar sesiones;
- limitar funciones;
- bloquear accesos;
- investigar actividad sospechosa;
- conservar evidencia estrictamente necesaria.

17. REPORTES

Las personas usuarias podrán reportar:

- perfiles;
- instituciones;
- visores;
- oportunidades;
- contenido;
- conductas.

Los reportes serán evaluados conforme a la información disponible.

18. PRIVACIDAD

El tratamiento de datos personales se rige por el Aviso de Privacidad de TDL.

Los Términos de Uso no sustituyen dicho aviso.

19. PROVEEDORES

TDL podrá utilizar proveedores tecnológicos para operar funciones como:

- autenticación;
- almacenamiento;
- video;
- infraestructura;
- correo;
- base de datos.

Estos proveedores deberán utilizarse conforme a los acuerdos y medidas de privacidad aplicables.

20. SUSPENSIÓN

TDL podrá suspender o limitar una cuenta cuando exista razonablemente:

- incumplimiento;
- riesgo para otros usuarios;
- fraude;
- abuso;
- incidente de seguridad;
- vulneración de derechos.

21. ELIMINACIÓN DE CUENTA

Las personas podrán solicitar el cierre de su cuenta.

Determinados datos podrán quedar temporalmente bloqueados cuando exista una razón jurídica legítima de conservación.

22. PROPIEDAD INTELECTUAL DE TDL

La plataforma, diseño, código, marca, logotipos y demás elementos propios de TDL estarán protegidos conforme a los derechos que correspondan.

23. DISPONIBILIDAD

TDL procurará mantener sus servicios disponibles, pero no garantiza funcionamiento ininterrumpido.

Podrán existir:

- mantenimiento;
- actualizaciones;
- incidentes;
- fallos de proveedores.

24. LIMITACIONES

Nada en estos Términos pretende excluir responsabilidades que legalmente no puedan excluirse.

25. CAMBIOS

Cuando estos Términos sean modificados de forma material se publicará una nueva versión.

TDL conservará registro de las versiones aceptadas.

26. LEGISLACIÓN

Estos Términos se interpretarán conforme a la legislación aplicable en México.

27. ACEPTACIÓN

Al seleccionar "Acepto los Términos de Uso" y completar el registro, la persona manifiesta electrónicamente su aceptación de la versión indicada.

FIN DE LOS TÉRMINOS DE USO v0.1
`.trim();

/* =========================================================
   AVISO DE PRIVACIDAD SIMPLIFICADO v0.1
   ========================================================= */

const PRIVACY_SIMPLIFIED_V01 = `
AVISO DE PRIVACIDAD SIMPLIFICADO
TALENTO DE LLANO

Versión 0.1
Fecha: 29 de octubre de 2026

Responsable:
[NOMBRE COMPLETO O RAZÓN SOCIAL PENDIENTE]

Operando bajo la denominación:
Talento de Llano

Domicilio:
[PENDIENTE]

Correo de privacidad:
[PENDIENTE]

Talento de Llano tratará los datos personales proporcionados durante el registro para crear y administrar la cuenta, identificar el tipo de usuario, proporcionar las funciones de la plataforma, proteger la seguridad y cumplir obligaciones aplicables.

Dependiendo del rol podrán tratarse datos como:

- nombre;
- apellidos;
- correo electrónico;
- fecha de nacimiento;
- ciudad y estado;
- información deportiva;
- información profesional;
- relación con instituciones;
- información de padres, madres o representantes legales.

Cuando se trate de menores de edad se aplicarán controles especiales.

Las cuentas de menores podrán permanecer restringidas hasta completar la vinculación y autorización correspondiente de un padre, madre o representante legal.

La creación de una cuenta no autoriza automáticamente:

- scouting;
- publicación de fotografía;
- publicación de video;
- transferencia de información a instituciones;
- contacto para oportunidades;
- comunicaciones opcionales.

Cuando dichas funciones dependan de consentimiento, éste será solicitado separadamente.

TDL podrá utilizar proveedores tecnológicos para operar la plataforma, incluyendo servicios de autenticación, base de datos, almacenamiento, video, infraestructura y comunicaciones.

Actualmente se prevé utilizar:

- Better Auth para autenticación;
- PostgreSQL para base de datos;
- Cloudflare R2 para fotografías;
- Mux para videos.

Los proveedores definitivos de hosting, base de datos de producción, email y verificación podrán definirse posteriormente.

TDL no vende datos personales.

Durante el MVP, TDL no utilizará fotografías, videos o perfiles para entrenar modelos de inteligencia artificial.

Las personas podrán ejercer los derechos de acceso, rectificación, cancelación y oposición, así como solicitar revocaciones o limitaciones cuando proceda.

Medio para derechos de privacidad:
[PENDIENTE]

El Aviso de Privacidad Integral contendrá información más detallada sobre:

- datos tratados;
- finalidades;
- menores;
- proveedores;
- transferencias;
- conservación;
- derechos;
- medidas de seguridad.

Al seleccionar "Confirmo que he leído el Aviso de Privacidad", la persona deja constancia de que dicho aviso le fue presentado.

Esta acción no sustituye los consentimientos específicos que puedan requerirse para determinadas funciones.

FIN DEL AVISO DE PRIVACIDAD SIMPLIFICADO v0.1
`.trim();

/* =========================================================
   AVISO DE PRIVACIDAD INTEGRAL v0.2
   ========================================================= */

const PRIVACY_INTEGRAL_V02 = `
AVISO DE PRIVACIDAD INTEGRAL
TALENTO DE LLANO

Versión 0.2
Fecha: 29 de octubre de 2026

1. RESPONSABLE

Responsable:
[NOMBRE COMPLETO O RAZÓN SOCIAL PENDIENTE]

Denominación comercial:
Talento de Llano

Domicilio:
[PENDIENTE]

Correo de privacidad:
[PENDIENTE]

Medio para ejercicio de derechos:
[PENDIENTE]

2. NATURALEZA DE TALENTO DE LLANO

Talento de Llano es una plataforma tecnológica orientada a facilitar la creación de perfiles deportivos, descubrimiento de talento y vinculación con instituciones deportivas.

3. PRINCIPIOS

TDL procurará tratar datos conforme a principios de licitud, finalidad, proporcionalidad, calidad, responsabilidad, seguridad y minimización.

4. DATOS DE CUENTA

TDL podrá tratar:

- nombre;
- apellidos;
- correo;
- fecha de nacimiento;
- rol;
- estado de cuenta;
- información de autenticación y seguridad.

5. DATOS DE JUGADORES

Podrán tratarse:

- ubicación general;
- posición deportiva;
- pierna dominante;
- estatura;
- nivel competitivo;
- club actual;
- disponibilidad;
- biografía deportiva;
- fotografías;
- videos.

TDL no requiere como parte ordinaria del MVP:

- domicilio particular exacto;
- información médica;
- datos biométricos;
- reconocimiento facial.

6. MENORES

Las personas menores de edad recibirán protecciones especiales.

Como política de producto:

- menores de 13 años no deberán disponer de una cuenta autónoma expuesta;
- entre 13 y 17 años podrán iniciar registro, pero determinadas funciones permanecerán restringidas;
- a partir de los 18 años podrán operar como personas adultas.

Esta clasificación constituye una política protectora del producto y no pretende presentarse como una edad legal general de consentimiento establecida por la legislación mexicana.

7. REPRESENTANTES

TDL podrá tratar información necesaria para comprobar:

- identidad;
- mayoría de edad;
- relación con el menor;
- facultad de representación.

Cuando sea posible, los documentos utilizados para verificar serán conservados sólo durante el tiempo necesario.

8. CONSENTIMIENTOS DE MENORES

TDL distinguirá entre autorizaciones para:

- creación y gestión del perfil;
- scouting;
- fotografía;
- video;
- transferencias;
- contacto para oportunidades;
- comunicaciones opcionales.

Estas decisiones deberán poder gestionarse separadamente.

9. VISORES

TDL podrá tratar:

- identidad;
- ubicación general;
- función profesional;
- experiencia;
- institución vinculada;
- estado de acceso.

Los visores del MVP deberán estar vinculados a una institución verificada.

10. INSTITUCIONES

TDL podrá tratar información para:

- identificar la institución;
- verificarla;
- administrar sus visores;
- registrar oportunidades;
- mantener seguridad y auditoría.

11. FINALIDADES NECESARIAS

Los datos podrán utilizarse para:

- crear cuentas;
- autenticar usuarios;
- administrar perfiles;
- verificar roles;
- mantener relaciones entre usuarios;
- proporcionar funciones solicitadas;
- prevenir fraude;
- mantener seguridad;
- atender solicitudes de derechos;
- cumplir obligaciones aplicables.

12. FINALIDADES QUE PUEDEN REQUERIR AUTORIZACIÓN

Cuando corresponda se solicitará autorización específica para:

- exposición a scouting;
- publicación de fotografía;
- publicación de video;
- transferencias determinadas;
- oportunidades;
- comunicaciones opcionales.

13. SCOUTING

La información visible a un visor será limitada conforme a:

- rol;
- estado;
- institución;
- configuración;
- consentimiento.

No deberán mostrarse datos de contacto privados o domicilio exacto de un menor.

14. FOTOGRAFÍAS

TDL prevé utilizar Cloudflare R2.

Las fotografías privadas se almacenarán mediante controles de acceso y no deberán utilizar URLs públicas permanentes cuando requieran protección.

TDL procurará eliminar metadata innecesaria, incluyendo ubicación GPS, cuando corresponda.

15. VIDEOS

TDL prevé utilizar Mux.

Los videos restringidos deberán emplear mecanismos de reproducción protegida.

TDL evitará incluir datos personales innecesarios en metadata técnica del proveedor.

16. INTELIGENCIA ARTIFICIAL

Durante el MVP:

- no se utilizarán perfiles para entrenamiento de IA;
- no se utilizarán fotografías para entrenamiento de IA;
- no se utilizarán videos para entrenamiento de IA;
- no se utilizará Mux AI;
- no existirá una puntuación automática de talento que determine de forma autónoma decisiones significativas.

17. BETTER AUTH

TDL utiliza Better Auth como librería de autenticación conectada a la infraestructura y base de datos de TDL.

18. POSTGRESQL

Los datos estructurados de la aplicación serán almacenados en PostgreSQL.

El proveedor de producción está pendiente de selección.

19. PROVEEDORES

TDL podrá utilizar encargados y proveedores tecnológicos.

El registro interno de proveedores deberá documentar:

- servicio;
- finalidad;
- datos involucrados;
- ubicación;
- acuerdos;
- subprocesadores;
- retención.

20. PROCESAMIENTO INTERNACIONAL

Algunos proveedores tecnológicos podrán procesar información fuera de México.

TDL no afirmará que toda la información permanece exclusivamente en territorio mexicano salvo que pueda garantizarlo técnicamente y contractualmente.

21. TRANSFERENCIAS

Cuando una comunicación de información a una institución constituya legalmente una transferencia que requiera consentimiento, TDL solicitará la autorización correspondiente.

La caracterización jurídica definitiva de determinados flujos deberá ser revisada antes del lanzamiento público.

22. COMUNICACIONES CON MENORES

TDL no diseñará el MVP para permitir comunicaciones privadas y secretas entre un visor y un menor.

El representante deberá participar o existir un mecanismo de supervisión equivalente.

23. SEGURIDAD

TDL implementará progresivamente medidas administrativas, técnicas y físicas para proteger:

- confidencialidad;
- integridad;
- disponibilidad;
- control de acceso.

24. LOGS Y AUDITORÍA

TDL podrá registrar eventos necesarios para:

- seguridad;
- prevención de abuso;
- investigación;
- cumplimiento.

Se evitará registrar contraseñas, secretos y contenido innecesario.

25. INCIDENTES

Cuando exista una vulneración que deba ser comunicada conforme a la legislación aplicable, TDL realizará las acciones correspondientes y notificará a las personas afectadas cuando proceda.

26. CONSERVACIÓN

Los datos serán conservados únicamente durante el tiempo necesario para cumplir sus finalidades y obligaciones aplicables.

TDL mantendrá una Política de Retención y Eliminación.

27. ELIMINACIÓN

Cuando corresponda podrán eliminarse:

- cuentas;
- perfiles;
- fotografías;
- videos;
- relaciones;
- sesiones.

Determinada información podrá permanecer bloqueada temporalmente cuando exista una razón jurídica legítima.

28. DERECHOS ARCO

Las personas podrán solicitar:

- Acceso;
- Rectificación;
- Cancelación;
- Oposición.

También podrán solicitar revocaciones o limitaciones cuando proceda.

29. PROCEDIMIENTO

Canal de privacidad:
[PENDIENTE]

TDL verificará razonablemente la identidad de la persona solicitante antes de revelar o modificar datos.

30. RECTIFICACIÓN DE EDAD

La fecha de nacimiento no deberá modificarse libremente para evadir restricciones de protección.

Las correcciones podrán requerir verificación adicional.

31. REPRESENTANTES

Los padres, madres o representantes podrán gestionar las autorizaciones de menores vinculados cuando hayan sido debidamente verificados.

32. REPORTES DE SEGURIDAD

TDL proporcionará mecanismos para reportar:

- usuarios;
- visores;
- instituciones;
- oportunidades;
- contenido;
- riesgos relacionados con menores.

33. VENTA DE DATOS

TDL no vende datos personales a data brokers.

34. PUBLICIDAD

Durante el MVP, TDL no utilizará publicidad conductual dirigida a menores basada en sus perfiles deportivos.

35. MOTORES DE BÚSQUEDA

Los perfiles privados o de menores no deberán quedar indexados públicamente por motores de búsqueda.

36. MAYORÍA DE EDAD

Cuando una persona cumpla 18 años, TDL podrá actualizar su relación con el representante y permitirle administrar directamente las decisiones correspondientes.

37. CAMBIOS AL AVISO

Cuando se realicen cambios materiales se publicará una nueva versión.

TDL conservará registros de versiones anteriores.

38. CONTACTO

Privacidad:
[PENDIENTE]

Seguridad:
[PENDIENTE]

ARCO:
[PENDIENTE]

39. ESTADO DE DESARROLLO

Antes del lanzamiento público deberán completarse:

- identidad jurídica del responsable;
- domicilio;
- canales de contacto;
- hosting;
- PostgreSQL de producción;
- proveedor de verificación;
- plazos pendientes;
- revisión jurídica profesional.

FIN DEL AVISO DE PRIVACIDAD INTEGRAL v0.2
`.trim();

/* =========================================================
   ACTUALIZACIÓN
   ========================================================= */

const documents = [
  {
    type: "TERMS_OF_USE" as const,
    version: "0.1",
    content: TERMS_OF_USE_V01,
  },
  {
    type: "PRIVACY_NOTICE" as const,
    version: "0.2",
    content: PRIVACY_INTEGRAL_V02,
  },
  {
    type: "PRIVACY_NOTICE_SIMPLIFIED" as const,
    version: "0.1",
    content: PRIVACY_SIMPLIFIED_V01,
  },
];

async function activateDocument(
  type: (typeof documents)[number]["type"],
  versionNumber: string,
  content: string,
) {
  const document = await prisma.legalDocument.findUnique({
    where: {
      type,
    },
  });

  if (!document) {
    throw new Error(
      `No existe LegalDocument para ${type}. Ejecuta primero prisma db seed.`,
    );
  }

  const version =
    await prisma.legalDocumentVersion.findUnique({
      where: {
        documentId_version: {
          documentId: document.id,
          version: versionNumber,
        },
      },
    });

  if (!version) {
    throw new Error(
      `No existe ${type} versión ${versionNumber}.`,
    );
  }

  const hash = sha256(content);

  await prisma.$transaction([
    prisma.legalDocumentVersion.updateMany({
      where: {
        documentId: document.id,
        isActive: true,
        NOT: {
          id: version.id,
        },
      },
      data: {
        isActive: false,
      },
    }),

    prisma.legalDocumentVersion.update({
      where: {
        id: version.id,
      },
      data: {
        contentText: content,
        contentHash: hash,
        isActive: true,
        publishedAt: new Date(),
      },
    }),
  ]);

  console.log(
    `✅ ${type} v${versionNumber}`,
  );

  console.log(
    `   SHA-256: ${hash}`,
  );
}

async function main() {
  console.log("");
  console.log(
    "⚖️ Activando documentos legales del registro...",
  );
  console.log("");

  for (const document of documents) {
    await activateDocument(
      document.type,
      document.version,
      document.content,
    );
  }

  console.log("");
  console.log(
    "✅ Documentos de registro activados correctamente.",
  );
}

main()
  .catch((error) => {
    console.error("");
    console.error(
      "❌ Error activando documentos legales:",
    );
    console.error(error);

    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
# Talento de Llano
## Matriz de Datos, Privacidad, Permisos y Consentimientos

Versión: 0.1
Estado: Borrador de diseño
Ámbito inicial: México

---

# 1. Objetivo

Este documento define qué información manejará Talento de Llano,
para qué será utilizada, quién podrá acceder a ella y qué controles
de seguridad y consentimiento deberán existir.

Esta matriz deberá utilizarse como base para:

- diseño del registro;
- modelo de base de datos;
- permisos por rol;
- aviso de privacidad;
- términos de uso;
- consentimientos;
- almacenamiento de documentos;
- moderación;
- seguridad;
- ejercicio de derechos ARCO.

---

# 2. Roles del sistema

Talento de Llano tendrá los siguientes roles:

PLAYER
GUARDIAN
SCOUT
INSTITUTION
ADMIN

## PLAYER

Cuenta de una persona que crea un perfil deportivo con el objetivo
de mostrar su trayectoria, características deportivas y contenido
audiovisual dentro de la plataforma.

Puede corresponder a una persona mayor o menor de edad.

## GUARDIAN

Cuenta de una persona adulta responsable de uno o más jugadores
menores de edad.

Su función será supervisar determinadas actividades del menor,
gestionar autorizaciones y participar en interacciones que
involucren oportunidades deportivas.

## SCOUT

Cuenta personal de un visor.

Para utilizar las funciones de búsqueda y contacto deberá estar
vinculado a una institución previamente verificada.

Una cuenta Scout no representa por sí misma una institución.

## INSTITUTION

Cuenta institucional correspondiente a un club, academia,
organización deportiva u otra entidad autorizada.

No podrá crearse mediante registro público.

Será creada o habilitada por un administrador interno de
Talento de Llano después de un proceso de verificación.

## ADMIN

Cuenta administrativa interna de Talento de Llano.

Nunca será una opción disponible en el registro público.

Tendrá funciones relacionadas con:

- verificación institucional;
- moderación;
- seguridad;
- gestión de reportes;
- supervisión de vinculaciones;
- soporte;
- cumplimiento de solicitudes relacionadas con privacidad.

Los permisos administrativos deberán limitarse según la función
del personal.

---

# 3. Registro público

El registro público permitirá únicamente:

1. Jugador
2. Tutor
3. Visor

Las instituciones deberán pasar por un proceso independiente.

---

# 4. Datos básicos de cuenta

Todo usuario podrá requerir:

- identificador interno;
- correo electrónico;
- contraseña protegida mediante hash;
- nombre;
- apellidos;
- fecha de nacimiento cuando resulte necesaria;
- rol;
- fecha de creación;
- estado de la cuenta;
- fecha de verificación del correo;
- aceptación de documentos legales;
- configuración de seguridad.

Nunca se almacenará una contraseña en texto plano.

---

# 5. Datos del jugador

## Datos obligatorios iniciales

- nombre;
- apellidos;
- fecha de nacimiento;
- estado;
- ciudad;
- posición principal;
- pierna dominante.

## Datos deportivos

Podrán incluir:

- posición secundaria;
- altura;
- peso, únicamente si se decide justificar su necesidad;
- club o academia actual;
- trayectoria deportiva;
- nivel competitivo;
- disponibilidad;
- descripción deportiva;
- número de camiseta opcional;
- historial de equipos;
- logros deportivos proporcionados por el usuario.

## Contenido multimedia

Podrá incluir:

- fotografía de perfil;
- fotografías deportivas;
- videos;
- miniaturas;
- descripción del video;
- fecha del contenido;
- información del partido o entrenamiento.

---

# 6. Datos que NO deberá pedir el perfil deportivo MVP

Como regla inicial no se solicitarán:

- domicilio particular;
- ubicación GPS precisa;
- escuela;
- CURP;
- RFC;
- información médica;
- historial clínico;
- enfermedades;
- información genética;
- religión;
- orientación sexual;
- opiniones políticas;
- datos bancarios.

Si posteriormente alguna función necesitara uno de estos datos,
deberá existir una nueva revisión de privacidad y necesidad antes
de implementarla.

---

# 7. Jugadores menores de edad

La plataforma deberá identificar si el jugador es menor mediante
su fecha de nacimiento.

Un perfil de menor tendrá el estado inicial:

GUARDIAN_REQUIRED

Hasta completar la vinculación con un tutor no deberá habilitarse
por completo.

Estados sugeridos:

GUARDIAN_REQUIRED
GUARDIAN_PENDING
ACTIVE
SUSPENDED

---

# 8. Privacidad por defecto de menores

Los perfiles de menores no serán indexados públicamente por
buscadores.

No se mostrará públicamente:

- correo;
- teléfono;
- domicilio;
- ubicación exacta;
- fecha de nacimiento exacta;
- información del tutor;
- documentos;
- información utilizada para verificar identidad.

Un visor autorizado podrá consultar únicamente la información
deportiva necesaria.

Ejemplo:

Visible:

- nombre o identificación deportiva definida;
- edad o categoría;
- posición;
- estado/ciudad;
- altura;
- pierna dominante;
- trayectoria;
- videos autorizados;
- disponibilidad.

No visible:

- email;
- teléfono;
- dirección;
- documentos;
- datos de autenticación;
- datos personales del tutor.

---

# 9. Tutor

El perfil del tutor podrá contener:

- nombre;
- apellidos;
- fecha de nacimiento;
- correo;
- teléfono de contacto cuando sea necesario;
- estado;
- ciudad;
- relación declarada con el jugador;
- jugadores vinculados;
- estado de verificación;
- registro de consentimientos.

Tipos de relación posibles:

MOTHER
FATHER
LEGAL_GUARDIAN
AUTHORIZED_RESPONSIBLE

La denominación final y los requisitos documentales deberán ser
validados jurídicamente antes de producción.

---

# 10. Verificación del tutor

No bastará con marcar:

"Soy su tutor".

Talento de Llano deberá prever un procedimiento para acreditar
razonablemente la representación o responsabilidad sobre el menor.

La plataforma podrá contemplar evidencia documental.

Ejemplos que deberán ser revisados jurídicamente:

- identificación de la persona adulta;
- documento que permita acreditar filiación;
- resolución o documento de tutela cuando corresponda;
- evidencia de la autorización otorgada.

Los requisitos exactos dependerán de la legislación civil
aplicable y deberán revisarse antes del lanzamiento real.

---

# 11. Documentos de verificación

Los documentos utilizados para verificación deberán mantenerse
separados de los perfiles normales.

Nunca deberán estar disponibles para:

- otros jugadores;
- otros tutores;
- visores;
- instituciones;
- usuarios públicos.

Sólo personal administrativo específicamente autorizado podrá
acceder a ellos.

Se deberán registrar:

- quién accedió;
- cuándo accedió;
- motivo;
- acción realizada.

---

# 12. Videos y fotografías de menores

Las fotografías y videos deberán tener autorización independiente.

El consentimiento para crear una cuenta no deberá considerarse
automáticamente como autorización para mostrar fotografías o videos.

Consentimientos separados sugeridos:

PROFILE_PROCESSING
PROFILE_VISIBILITY
PHOTO_PUBLICATION
VIDEO_PUBLICATION
SCOUT_VISIBILITY
SPORTS_CONTACT

Cada autorización deberá registrar:

- identificador;
- menor;
- tutor;
- tipo;
- versión del documento;
- fecha;
- estado;
- fecha de revocación, si existe.

---

# 13. Visores

Datos del visor:

- nombre;
- apellidos;
- fecha de nacimiento;
- correo;
- ciudad;
- estado;
- fotografía opcional;
- experiencia o función deportiva;
- institución vinculada;
- estado de vinculación.

Estados:

UNLINKED
PENDING
ACTIVE
REJECTED
REVOKED
SUSPENDED

Un visor sin vinculación activa no podrá utilizar las funciones
sensibles de scouting.

---

# 14. Vinculación visor-institución

Flujo:

Visor crea cuenta
→ solicita vinculación
→ institución revisa
→ Talento de Llano puede supervisar
→ vínculo aprobado

Una institución podrá retirar la vinculación.

Cuando el vínculo termine, el visor deberá perder las facultades
derivadas de esa institución.

---

# 15. Instituciones

Una institución NO se registrará públicamente.

Flujo:

Solicitud o contacto institucional
→ revisión
→ verificación
→ ADMIN crea la institución
→ asignación de responsable institucional
→ activación

Datos posibles:

- nombre oficial;
- nombre deportivo;
- tipo de institución;
- país;
- estado;
- ciudad;
- correo institucional;
- teléfono institucional;
- sitio web;
- redes oficiales;
- logotipo;
- persona responsable;
- estado de verificación.

Estados:

PENDING
VERIFIED
REJECTED
SUSPENDED

---

# 16. Verificación institucional

Los requisitos podrán variar según el tipo de organización.

No debe asumirse que todas las academias o clubes cuentan con la
misma estructura jurídica.

Talento de Llano deberá crear una política de verificación
institucional diferenciada.

Podrán utilizarse, cuando corresponda:

- información fiscal;
- datos de constitución;
- representación;
- sitio oficial;
- redes institucionales;
- correo corporativo;
- evidencia de actividades;
- documentación que permita comprobar la existencia y control
  de la organización.

Los requisitos definitivos deberán ser revisados legalmente.

---

# 17. Mensajería

La plataforma podrá almacenar:

- conversación;
- participantes;
- mensajes;
- fecha y hora;
- estado;
- archivos permitidos;
- reportes;
- información necesaria para moderación.

---

# 18. Mensajería con menores

No se permitirá chat privado aislado:

SCOUT ↔ MINOR

Cuando un visor contacte a un jugador menor deberá existir
supervisión del tutor.

Modelo:

SCOUT
  ↓
CONVERSATION
  ├── MINOR PLAYER
  └── GUARDIAN

El tutor no podrá ser eliminado de esa conversación por el visor
ni por el menor.

---

# 19. Información del menor que recibe el visor

Un visor vinculado y autorizado podrá consultar únicamente la
información necesaria para evaluar el perfil deportivo.

No podrá acceder a:

- documentos del tutor;
- documentos del menor;
- teléfono personal del menor;
- correo personal del menor;
- datos de autenticación;
- dirección particular;
- información interna de seguridad.

---

# 20. Oportunidades

Solamente una institución autorizada podrá publicar oportunidades
oficiales en el MVP.

El visor no publicará oportunidades a título personal.

La oportunidad podrá contener:

- institución;
- título;
- descripción;
- tipo;
- edad mínima/máxima;
- posiciones;
- ciudad;
- estado;
- fecha;
- requisitos;
- capacidad;
- fecha límite;
- estado.

---

# 21. Contacto fuera de la plataforma

El diseño deberá evitar exponer directamente información personal
del menor.

Cuando una oportunidad requiera continuar fuera de Talento de
Llano, se deberá definir un procedimiento de contacto donde el
tutor permanezca informado.

---

# 22. Consentimientos

Aceptar los términos no equivaldrá a autorizar todas las
finalidades.

Tipos sugeridos:

TERMS_ACCEPTANCE
PRIVACY_ACKNOWLEDGEMENT
MINOR_PROFILE
PHOTO_PUBLICATION
VIDEO_PUBLICATION
SCOUT_PROFILE_ACCESS
SPORTS_OPPORTUNITY_CONTACT
OPTIONAL_COMMUNICATIONS

Los consentimientos que legalmente puedan revocarse deberán
contar con un mecanismo para hacerlo.

---

# 23. Evidencia de aceptación

No utilizar únicamente:

accepted = true

Se almacenará al menos:

- usuario;
- documento;
- versión;
- fecha de aceptación;
- estado;
- revocación cuando corresponda.

Modelo conceptual:

LegalDocument
LegalDocumentVersion
LegalAcceptance
ConsentRecord

---

# 24. Términos y aviso de privacidad

Los términos de uso y el aviso de privacidad son documentos
diferentes.

## Términos

Regulan:

- funcionamiento del servicio;
- reglas de las cuentas;
- conducta;
- responsabilidades;
- contenido;
- oportunidades;
- suspensiones;
- propiedad intelectual;
- limitaciones del servicio.

## Aviso de privacidad

Explica:

- responsable;
- datos tratados;
- finalidades;
- derechos;
- mecanismos de control;
- transferencias;
- medidas y procedimientos correspondientes.

---

# 25. Derechos de privacidad

La plataforma deberá contar con un procedimiento para:

- acceso;
- rectificación;
- cancelación;
- oposición.

También deberá existir mecanismo de revocación de consentimiento
cuando corresponda.

La implementación podrá iniciar mediante solicitud administrativa
y posteriormente automatizarse.

---

# 26. Seguridad

Los controles mínimos de arquitectura deberán contemplar:

- HTTPS;
- contraseñas con hash seguro;
- sesiones revocables;
- autorización en servidor;
- RBAC;
- MFA para administradores;
- MFA recomendable para instituciones;
- almacenamiento privado de documentos;
- URLs temporales o firmadas para archivos restringidos;
- registros de auditoría;
- protección contra abuso;
- rate limiting;
- copias de seguridad protegidas;
- separación de entornos;
- secretos fuera del repositorio.

Ocultar un botón en la interfaz no constituye autorización.

Toda autorización sensible deberá verificarse también en servidor.

---

# 27. Auditoría administrativa

Acciones relevantes deberán generar eventos de auditoría.

Ejemplos:

ADMIN_LOGIN
VIEW_VERIFICATION_DOCUMENT
APPROVE_INSTITUTION
REJECT_INSTITUTION
APPROVE_SCOUT_LINK
SUSPEND_ACCOUNT
DELETE_CONTENT
MODIFY_CONSENT
HANDLE_PRIVACY_REQUEST

El registro deberá contener:

- administrador;
- acción;
- recurso;
- fecha;
- resultado.

Nunca se deberá registrar una contraseña.

---

# 28. Moderación

La plataforma deberá permitir reportar:

- perfil;
- usuario;
- mensaje;
- video;
- oportunidad;
- institución.

Motivos sugeridos:

HARASSMENT
FRAUD
FAKE_PROFILE
INAPPROPRIATE_CONTACT
CHILD_SAFETY
PRIVACY
COPYRIGHT
IMPERSONATION
SPAM
OTHER

---

# 29. Protección infantil

Los casos relacionados con seguridad de menores tendrán prioridad
especial.

Talento de Llano deberá contar con:

- mecanismo de reporte;
- bloqueo;
- moderación;
- suspensión preventiva cuando proceda;
- trazabilidad;
- procedimiento interno de escalamiento.

---

# 30. Retención

No se definirán periodos arbitrarios hasta estudiar la finalidad
y obligaciones aplicables de cada categoría de información.

Se deberá definir una tabla independiente para:

- cuentas;
- perfiles;
- videos;
- mensajes;
- consentimientos;
- documentos de verificación;
- reportes;
- auditorías;
- solicitudes de privacidad.

Cuando los datos dejen de ser necesarios deberán seguirse los
procedimientos legalmente aplicables de bloqueo, conservación y
supresión.

---

# 31. Proveedores

Antes de integrar un proveedor se deberá documentar:

- qué información recibe;
- finalidad;
- ubicación de almacenamiento;
- subprocesadores;
- medidas de seguridad;
- eliminación;
- transferencia internacional cuando corresponda;
- obligaciones contractuales.

Ejemplos:

- hosting;
- base de datos;
- almacenamiento;
- video/CDN;
- email;
- autenticación;
- analytics;
- monitoreo.

---

# 32. Analytics y publicidad

El MVP evitará publicidad conductual dirigida a menores.

No se instalarán herramientas de seguimiento publicitario sin una
revisión de privacidad.

Analytics deberá configurarse siguiendo minimización de datos.

---

# 33. Perfil público

Como configuración inicial:

- los menores no tendrán perfil abierto indexable;
- su información será visible únicamente según permisos;
- la visibilidad de jugadores adultos será configurable en una
  fase posterior.

---

# 34. Eliminación de cuenta

La interfaz deberá permitir iniciar una solicitud de cierre.

El cierre no implicará necesariamente borrar inmediatamente todos
los registros cuando exista una justificación legal para su
bloqueo o conservación.

Se deberá documentar el proceso.

---

# 35. Documentos jurídicos necesarios

Antes de producción deberán existir:

1. Términos de Uso.
2. Aviso de Privacidad Integral.
3. Aviso de Privacidad Simplificado para formularios.
4. Consentimiento y autorización aplicable a menores.
5. Autorización de uso/publicación de imagen y video.
6. Normas de Comunidad.
7. Política de Seguridad Infantil.
8. Política de Verificación de Visores.
9. Política de Verificación Institucional.
10. Política de Contenido y Propiedad Intelectual.
11. Política de Cookies y tecnologías de seguimiento, si aplica.
12. Procedimiento de derechos ARCO.
13. Política interna de retención y eliminación.
14. Política interna de acceso administrativo.
15. Plan de respuesta a incidentes.
16. Procedimiento interno de moderación y escalamiento.
17. Reglas para proveedores y encargados del tratamiento.

---

# 36. Principios del MVP

Talento de Llano seguirá estas reglas:

1. No recopilar información que no sea necesaria.
2. La seguridad de menores prevalece sobre funciones sociales.
3. Los menores requieren supervisión correspondiente.
4. Ningún visor independiente puede hacer scouting.
5. Los visores deben estar vinculados a instituciones.
6. Las instituciones son creadas mediante proceso administrativo.
7. Los documentos de verificación están separados del perfil.
8. La información de contacto de menores no se muestra a visores.
9. Las fotografías y videos cuentan con controles específicos.
10. Toda autorización sensible se valida en servidor.
11. Los usuarios mantienen derechos sobre su contenido.
12. La plataforma no garantiza contratos, fichajes ni selección.
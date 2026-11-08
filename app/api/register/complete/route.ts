import { NextResponse } from "next/server";
import { isAPIError } from "better-auth/api";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const PLAYER_POSITIONS = [
  "PORTERO",
  "DEFENSA_CENTRAL",
  "LATERAL_DERECHO",
  "LATERAL_IZQUIERDO",
  "MEDIO_CENTRO",
  "MEDIO_DEFENSIVO",
  "MEDIO_OFENSIVO",
  "EXTREMO_DERECHO",
  "EXTREMO_IZQUIERDO",
  "DELANTERO",
] as const;

const DOMINANT_FEET = [
  "RIGHT",
  "LEFT",
  "BOTH",
] as const;

const COMPETITIVE_LEVELS = [
  "RECREATIONAL",
  "SCHOOL",
  "LOCAL_LEAGUE",
  "ACADEMY",
  "YOUTH_ACADEMY",
  "SEMI_PROFESSIONAL",
  "PROFESSIONAL",
] as const;

const PLAYER_AVAILABILITIES = [
  "AVAILABLE",
  "LISTENING",
  "NOT_AVAILABLE",
] as const;

const GUARDIAN_INTENTS = [
  "LINK_EXISTING",
  "MANAGE_MINOR",
] as const;

const SCOUT_FUNCTIONS = [
  "SCOUT",
  "COACH",
  "SPORTING_DIRECTOR",
  "SPORTS_COORDINATOR",
  "ANALYST",
  "TALENT_RECRUITMENT",
  "OTHER",
] as const;

const SCOUT_EXPERIENCE = [
  "LESS_THAN_ONE_YEAR",
  "ONE_TO_TWO_YEARS",
  "THREE_TO_FIVE_YEARS",
  "SIX_TO_TEN_YEARS",
  "MORE_THAN_TEN_YEARS",
] as const;

type PublicRole =
  | "player"
  | "guardian"
  | "scout";

function isRecord(
  value: unknown,
): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function getString(
  object: Record<string, unknown>,
  key: string,
) {
  const value = object[key];

  return typeof value === "string"
    ? value.trim()
    : "";
}

function isAllowed<
  const T extends readonly string[],
>(
  value: string,
  allowed: T,
): value is T[number] {
  return allowed.includes(
    value as T[number],
  );
}

function isPublicRole(
  value: unknown,
): value is PublicRole {
  return (
    value === "player" ||
    value === "guardian" ||
    value === "scout"
  );
}

function parseBirthDate(value: string) {
  const match =
    /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

  if (!match) {
    return null;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const date = new Date(
    Date.UTC(year, month - 1, day),
  );

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }

  return date;
}

function getCurrentMexicoDate() {
  const parts = new Intl.DateTimeFormat(
    "en-US",
    {
      timeZone: "America/Mexico_City",
      year: "numeric",
      month: "numeric",
      day: "numeric",
    },
  ).formatToParts(new Date());

  const year = Number(
    parts.find(
      (part) => part.type === "year",
    )?.value,
  );

  const month = Number(
    parts.find(
      (part) => part.type === "month",
    )?.value,
  );

  const day = Number(
    parts.find(
      (part) => part.type === "day",
    )?.value,
  );

  return {
    year,
    month,
    day,
  };
}

function calculateAge(birthDate: Date) {
  const today = getCurrentMexicoDate();

  const birthYear =
    birthDate.getUTCFullYear();

  const birthMonth =
    birthDate.getUTCMonth() + 1;

  const birthDay =
    birthDate.getUTCDate();

  let age = today.year - birthYear;

  const birthdayPassed =
    today.month > birthMonth ||
    (today.month === birthMonth &&
      today.day >= birthDay);

  if (!birthdayPassed) {
    age -= 1;
  }

  return age;
}

export async function POST(request: Request) {
  let createdUserId: string | null = null;

  try {
    const body: unknown = await request.json();

    if (!isRecord(body)) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Los datos del registro no son válidos.",
        },
        { status: 400 },
      );
    }

    const role = body.role;

    if (!isPublicRole(role)) {
      return NextResponse.json(
        {
          success: false,
          message:
            "El tipo de cuenta no es válido.",
        },
        { status: 400 },
      );
    }

    const account = body.account;
    const profile = body.profile;
    const legal = body.legal;

    if (
      !isRecord(account) ||
      !isRecord(profile) ||
      !isRecord(legal)
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Faltan datos obligatorios del registro.",
        },
        { status: 400 },
      );
    }

    // ==========================================
    // DATOS DE CUENTA
    // ==========================================

    const firstName = getString(
      account,
      "firstName",
    );

    const lastName = getString(
      account,
      "lastName",
    );

    const email = getString(
      account,
      "email",
    ).toLowerCase();

    const password = getString(
      account,
      "password",
    );

    const birthDateText = getString(
      account,
      "birthDate",
    );

    const birthDate =
      parseBirthDate(birthDateText);

    if (
      firstName.length < 2 ||
      lastName.length < 2
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "El nombre y los apellidos no son válidos.",
        },
        { status: 400 },
      );
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email,
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "El correo electrónico no es válido.",
        },
        { status: 400 },
      );
    }

    if (
      password.length < 8 ||
      password.length > 128
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "La contraseña debe tener entre 8 y 128 caracteres.",
        },
        { status: 400 },
      );
    }

    if (!birthDate) {
      return NextResponse.json(
        {
          success: false,
          message:
            "La fecha de nacimiento no es válida.",
        },
        { status: 400 },
      );
    }

    const age = calculateAge(birthDate);

    if (age < 0) {
      return NextResponse.json(
        {
          success: false,
          message:
            "La fecha de nacimiento no es válida.",
        },
        { status: 400 },
      );
    }

    if (
      (role === "guardian" ||
        role === "scout") &&
      age < 18
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Las cuentas de Tutor y Visor requieren ser mayor de edad.",
        },
        { status: 400 },
      );
    }

    // ==========================================
    // ACEPTACIONES DEL PASO LEGAL
    // ==========================================

    if (
      legal.termsAccepted !== true ||
      legal.privacyAcknowledged !== true ||
      legal.informationConfirmed !== true
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Debes aceptar los requisitos obligatorios del registro.",
        },
        { status: 400 },
      );
    }

    const isMinor =
      role === "player" && age < 18;

    if (
      isMinor &&
      legal.minorRestrictionsAcknowledged !==
        true
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Debes confirmar las condiciones aplicables a jugadores menores de edad.",
        },
        { status: 400 },
      );
    }

    // ==========================================
    // VALIDAR PERFIL ANTES DE CREAR EL USER
    // ==========================================

    if (role === "player") {
      const state = getString(
        profile,
        "state",
      );

      const city = getString(
        profile,
        "city",
      );

      const primaryPosition = getString(
        profile,
        "primaryPosition",
      );

      const secondaryPosition = getString(
        profile,
        "secondaryPosition",
      );

      const dominantFoot = getString(
        profile,
        "dominantFoot",
      );

      const competitiveLevel = getString(
        profile,
        "competitiveLevel",
      );

      const availability = getString(
        profile,
        "availability",
      );

      const heightCm = Number(
        getString(profile, "heightCm"),
      );

      if (
        !state ||
        city.length < 2 ||
        !isAllowed(
          primaryPosition,
          PLAYER_POSITIONS,
        ) ||
        !isAllowed(
          dominantFoot,
          DOMINANT_FEET,
        ) ||
        !isAllowed(
          competitiveLevel,
          COMPETITIVE_LEVELS,
        ) ||
        !isAllowed(
          availability,
          PLAYER_AVAILABILITIES,
        ) ||
        !Number.isInteger(heightCm) ||
        heightCm < 120 ||
        heightCm > 230
      ) {
        return NextResponse.json(
          {
            success: false,
            message:
              "Los datos deportivos no son válidos.",
          },
          { status: 400 },
        );
      }

      if (
        secondaryPosition &&
        !isAllowed(
          secondaryPosition,
          PLAYER_POSITIONS,
        )
      ) {
        return NextResponse.json(
          {
            success: false,
            message:
              "La posición secundaria no es válida.",
          },
          { status: 400 },
        );
      }
    }

    if (role === "guardian") {
      const state = getString(
        profile,
        "state",
      );

      const city = getString(
        profile,
        "city",
      );

      const onboardingIntent = getString(
        profile,
        "onboardingIntent",
      );

      if (
        !state ||
        city.length < 2 ||
        !isAllowed(
          onboardingIntent,
          GUARDIAN_INTENTS,
        )
      ) {
        return NextResponse.json(
          {
            success: false,
            message:
              "Los datos del Tutor no son válidos.",
          },
          { status: 400 },
        );
      }
    }

    if (role === "scout") {
      const state = getString(
        profile,
        "state",
      );

      const city = getString(
        profile,
        "city",
      );

      const professionalFunction =
        getString(
          profile,
          "professionalFunction",
        );

      const experience = getString(
        profile,
        "experience",
      );

      if (
        !state ||
        city.length < 2 ||
        !isAllowed(
          professionalFunction,
          SCOUT_FUNCTIONS,
        ) ||
        !isAllowed(
          experience,
          SCOUT_EXPERIENCE,
        )
      ) {
        return NextResponse.json(
          {
            success: false,
            message:
              "Los datos profesionales del Visor no son válidos.",
          },
          { status: 400 },
        );
      }
    }

    // ==========================================
    // BETTER AUTH
    // ==========================================

    const signUpResult =
      await auth.api.signUpEmail({
        returnHeaders: true,

        body: {
          name: `${firstName} ${lastName}`,
          email,
          password,
        },
      });

    const createdUser =
      await prisma.user.findUnique({
        where: {
          email,
        },
        select: {
          id: true,
        },
      });

    if (!createdUser) {
      throw new Error(
        "Better Auth creó la cuenta pero no se encontró el usuario.",
      );
    }

    createdUserId = createdUser.id;

    // ==========================================
    // COMPLETAR PERFIL TDL
    // ==========================================

    await prisma.$transaction(
      async (tx) => {
        const existing =
          await tx.user.findUnique({
            where: {
              id: createdUser.id,
            },

            select: {
              playerProfile: {
                select: {
                  id: true,
                },
              },

              guardianProfile: {
                select: {
                  id: true,
                },
              },

              scoutProfile: {
                select: {
                  id: true,
                },
              },
            },
          });

        if (!existing) {
          throw new Error(
            "No se encontró el usuario recién creado.",
          );
        }

        if (
          existing.playerProfile ||
          existing.guardianProfile ||
          existing.scoutProfile
        ) {
          throw new Error(
            "La cuenta ya tiene un perfil asignado.",
          );
        }

        const databaseRole =
          role === "player"
            ? "PLAYER"
            : role === "guardian"
              ? "GUARDIAN"
              : "SCOUT";

        await tx.user.update({
          where: {
            id: createdUser.id,
          },

          data: {
            firstName,
            lastName,
            birthDate,
            role: databaseRole,
            status: "ACTIVE",
          },
        });

        if (role === "player") {
          const primaryPosition =
            getString(
              profile,
              "primaryPosition",
            );

          const secondaryPosition =
            getString(
              profile,
              "secondaryPosition",
            );

          const dominantFoot =
            getString(
              profile,
              "dominantFoot",
            );

          const competitiveLevel =
            getString(
              profile,
              "competitiveLevel",
            );

          const availability =
            getString(
              profile,
              "availability",
            );

          await tx.playerProfile.create({
            data: {
              userId: createdUser.id,

              accessStatus: isMinor
                ? "GUARDIAN_REQUIRED"
                : "ACTIVE",

              state: getString(
                profile,
                "state",
              ),

              city: getString(
                profile,
                "city",
              ),

              primaryPosition:
                primaryPosition as (typeof PLAYER_POSITIONS)[number],

              secondaryPosition:
                secondaryPosition
                  ? (secondaryPosition as (typeof PLAYER_POSITIONS)[number])
                  : null,

              dominantFoot:
                dominantFoot as (typeof DOMINANT_FEET)[number],

              heightCm: Number(
                getString(
                  profile,
                  "heightCm",
                ),
              ),

              competitiveLevel:
                competitiveLevel as (typeof COMPETITIVE_LEVELS)[number],

              currentClub:
                getString(
                  profile,
                  "currentClub",
                ) || null,

              availability:
                availability as (typeof PLAYER_AVAILABILITIES)[number],
            },
          });
        }

        if (role === "guardian") {
          await tx.guardianProfile.create({
            data: {
              userId: createdUser.id,

              state: getString(
                profile,
                "state",
              ),

              city: getString(
                profile,
                "city",
              ),

              onboardingIntent:
                getString(
                  profile,
                  "onboardingIntent",
                ) as (typeof GUARDIAN_INTENTS)[number],
            },
          });
        }

        if (role === "scout") {
          await tx.scoutProfile.create({
            data: {
              userId: createdUser.id,

              state: getString(
                profile,
                "state",
              ),

              city: getString(
                profile,
                "city",
              ),

              professionalFunction:
                getString(
                  profile,
                  "professionalFunction",
                ) as (typeof SCOUT_FUNCTIONS)[number],

              experience:
                getString(
                  profile,
                  "experience",
                ) as (typeof SCOUT_EXPERIENCE)[number],

              claimedInstitutionName:
                getString(
                  profile,
                  "claimedInstitutionName",
                ) || null,

              accessStatus: "UNLINKED",
            },
          });
        }
      },
    );

    // ==========================================
    // DEVOLVER COOKIE DE BETTER AUTH
    // ==========================================

    const response = NextResponse.json({
      success: true,
      message:
        "La cuenta fue creada correctamente.",
      role,
      isMinor,
    });

    for (
      const cookie of signUpResult.headers.getSetCookie()
    ) {
      response.headers.append(
        "set-cookie",
        cookie,
      );
    }

    return response;
  } catch (error) {
    console.error(
      "Error al completar registro:",
      error,
    );

    /*
     * Si Better Auth alcanzó a crear un usuario,
     * pero falló la creación del perfil TDL,
     * limpiamos esa cuenta incompleta.
     */
    if (createdUserId) {
      try {
        await prisma.user.delete({
          where: {
            id: createdUserId,
          },
        });
      } catch (cleanupError) {
        console.error(
          "No se pudo limpiar la cuenta incompleta:",
          cleanupError,
        );
      }
    }

    if (isAPIError(error)) {
      return NextResponse.json(
        {
          success: false,
          message: error.message,
        },
        {
          status: 400,
        },
      );
    }

    return NextResponse.json(
      {
        success: false,
        message:
          "No pudimos completar el registro. Inténtalo nuevamente.",
      },
      {
        status: 500,
      },
    );
  }
}
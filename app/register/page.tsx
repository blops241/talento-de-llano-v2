import { RegisterAccountStep } from "@/components/auth/RegisterAccountStep";
import { RegisterGuardianProfileStep } from "@/components/auth/RegisterGuardianProfileStep";
import { RegisterLegalStep } from "@/components/auth/RegisterLegalStep";
import { RegisterPlayerProfileStep } from "@/components/auth/RegisterPlayerProfileStep";
import { RegisterRoleSelector } from "@/components/auth/RegisterRoleSelector";
import { RegisterScoutProfileStep } from "@/components/auth/RegisterScoutProfileStep";

export const instant = false;

type RegisterRole =
  | "player"
  | "guardian"
  | "scout";

type RegisterPageProps = {
  searchParams: Promise<{
    role?: string;
    step?: string;
  }>;
};

function isRegisterRole(
  role: string | undefined,
): role is RegisterRole {
  return (
    role === "player" ||
    role === "guardian" ||
    role === "scout"
  );
}

export default async function RegisterPage({
  searchParams,
}: RegisterPageProps) {
  const params = await searchParams;

  const role = params.role;
  const step = params.step;

  if (
    step === "account" &&
    isRegisterRole(role)
  ) {
    return (
      <RegisterAccountStep role={role} />
    );
  }

  if (
    step === "profile" &&
    role === "player"
  ) {
    return (
      <RegisterPlayerProfileStep
        name=""
        isMinor={false}
      />
    );
  }

  if (
    step === "profile" &&
    role === "guardian"
  ) {
    return (
      <RegisterGuardianProfileStep
        name=""
      />
    );
  }

  if (
    step === "profile" &&
    role === "scout"
  ) {
    return (
      <RegisterScoutProfileStep
        name=""
      />
    );
  }

  if (
    step === "legal" &&
    isRegisterRole(role)
  ) {
    return (
      <RegisterLegalStep role={role} />
    );
  }

  return <RegisterRoleSelector />;
}
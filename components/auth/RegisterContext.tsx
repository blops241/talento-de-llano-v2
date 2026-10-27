"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type RegisterRole = "player" | "guardian" | "scout";

export type AccountData = {
  firstName: string;
  lastName: string;
  birthDate: string;
  email: string;
  password: string;
  isMinor: boolean;
};

export type PlayerProfileData = {
  state: string;
  city: string;
  primaryPosition: string;
  secondaryPosition: string;
  dominantFoot: string;
  heightCm: string;
  competitiveLevel: string;
  currentClub: string;
  availability: string;
};

export type GuardianProfileData = {
  state: string;
  city: string;
  onboardingIntent: string;
};

export type ScoutProfileData = {
  state: string;
  city: string;
  professionalFunction: string;
  experience: string;
  claimedInstitutionName: string;
};

type RegisterContextValue = {
  role: RegisterRole | null;
  setRole: (role: RegisterRole | null) => void;

  account: AccountData | null;
  setAccount: (account: AccountData | null) => void;

  playerProfile: PlayerProfileData | null;
  setPlayerProfile: (profile: PlayerProfileData | null) => void;

  guardianProfile: GuardianProfileData | null;
  setGuardianProfile: (profile: GuardianProfileData | null) => void;

  scoutProfile: ScoutProfileData | null;
  setScoutProfile: (profile: ScoutProfileData | null) => void;

  resetRegistration: () => void;
};

const RegisterContext = createContext<RegisterContextValue | null>(null);

export function RegisterProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<RegisterRole | null>(null);
  const [account, setAccount] = useState<AccountData | null>(null);

  const [playerProfile, setPlayerProfile] =
    useState<PlayerProfileData | null>(null);

  const [guardianProfile, setGuardianProfile] =
    useState<GuardianProfileData | null>(null);

  const [scoutProfile, setScoutProfile] =
    useState<ScoutProfileData | null>(null);

  function resetRegistration() {
    setRole(null);
    setAccount(null);
    setPlayerProfile(null);
    setGuardianProfile(null);
    setScoutProfile(null);
  }

  const value = useMemo(
    () => ({
      role,
      setRole,
      account,
      setAccount,
      playerProfile,
      setPlayerProfile,
      guardianProfile,
      setGuardianProfile,
      scoutProfile,
      setScoutProfile,
      resetRegistration,
    }),
    [
      role,
      account,
      playerProfile,
      guardianProfile,
      scoutProfile,
    ],
  );

  return (
    <RegisterContext.Provider value={value}>
      {children}
    </RegisterContext.Provider>
  );
}

export function useRegister() {
  const context = useContext(RegisterContext);

  if (!context) {
    throw new Error(
      "useRegister debe utilizarse dentro de RegisterProvider",
    );
  }

  return context;
}
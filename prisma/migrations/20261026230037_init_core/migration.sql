-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('PLAYER', 'GUARDIAN', 'SCOUT', 'INSTITUTION', 'ADMIN');

-- CreateEnum
CREATE TYPE "UserStatus" AS ENUM ('PENDING_EMAIL_VERIFICATION', 'ACTIVE', 'SUSPENDED', 'DISABLED');

-- CreateEnum
CREATE TYPE "PlayerAccessStatus" AS ENUM ('ACTIVE', 'GUARDIAN_REQUIRED', 'GUARDIAN_PENDING', 'SUSPENDED');

-- CreateEnum
CREATE TYPE "PlayerPosition" AS ENUM ('PORTERO', 'DEFENSA_CENTRAL', 'LATERAL_DERECHO', 'LATERAL_IZQUIERDO', 'MEDIO_CENTRO', 'MEDIO_DEFENSIVO', 'MEDIO_OFENSIVO', 'EXTREMO_DERECHO', 'EXTREMO_IZQUIERDO', 'DELANTERO');

-- CreateEnum
CREATE TYPE "DominantFoot" AS ENUM ('RIGHT', 'LEFT', 'BOTH');

-- CreateEnum
CREATE TYPE "CompetitiveLevel" AS ENUM ('RECREATIONAL', 'SCHOOL', 'LOCAL_LEAGUE', 'ACADEMY', 'YOUTH_ACADEMY', 'SEMI_PROFESSIONAL', 'PROFESSIONAL');

-- CreateEnum
CREATE TYPE "PlayerAvailability" AS ENUM ('AVAILABLE', 'LISTENING', 'NOT_AVAILABLE');

-- CreateEnum
CREATE TYPE "GuardianOnboardingIntent" AS ENUM ('LINK_EXISTING', 'MANAGE_MINOR');

-- CreateEnum
CREATE TYPE "GuardianPlayerStatus" AS ENUM ('PENDING', 'ACTIVE', 'REJECTED', 'REVOKED', 'SUSPENDED');

-- CreateEnum
CREATE TYPE "ScoutAccessStatus" AS ENUM ('UNLINKED', 'PENDING', 'ACTIVE', 'REJECTED', 'REVOKED', 'SUSPENDED');

-- CreateEnum
CREATE TYPE "ScoutProfessionalFunction" AS ENUM ('SCOUT', 'COACH', 'SPORTING_DIRECTOR', 'SPORTS_COORDINATOR', 'ANALYST', 'TALENT_RECRUITMENT', 'OTHER');

-- CreateEnum
CREATE TYPE "ScoutExperienceBand" AS ENUM ('LESS_THAN_ONE_YEAR', 'ONE_TO_TWO_YEARS', 'THREE_TO_FIVE_YEARS', 'SIX_TO_TEN_YEARS', 'MORE_THAN_TEN_YEARS');

-- CreateEnum
CREATE TYPE "InstitutionStatus" AS ENUM ('PENDING', 'VERIFIED', 'REJECTED', 'SUSPENDED');

-- CreateEnum
CREATE TYPE "InstitutionScoutStatus" AS ENUM ('PENDING', 'ACTIVE', 'REJECTED', 'REVOKED', 'SUSPENDED');

-- CreateEnum
CREATE TYPE "LegalDocumentType" AS ENUM ('TERMS_OF_USE', 'PRIVACY_NOTICE', 'COMMUNITY_GUIDELINES', 'CHILD_SAFETY_POLICY', 'MINOR_AUTHORIZATION', 'MEDIA_AUTHORIZATION');

-- CreateEnum
CREATE TYPE "ConsentType" AS ENUM ('MINOR_PROFILE', 'PHOTO_PUBLICATION', 'VIDEO_PUBLICATION', 'SCOUT_PROFILE_ACCESS', 'SPORTS_OPPORTUNITY_CONTACT', 'OPTIONAL_COMMUNICATIONS');

-- CreateEnum
CREATE TYPE "ConsentStatus" AS ENUM ('PENDING', 'GRANTED', 'REJECTED', 'REVOKED');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "firstName" TEXT,
    "lastName" TEXT,
    "birthDate" DATE,
    "role" "UserRole" NOT NULL,
    "status" "UserStatus" NOT NULL DEFAULT 'ACTIVE',
    "emailVerifiedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PlayerProfile" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "accessStatus" "PlayerAccessStatus" NOT NULL DEFAULT 'ACTIVE',
    "state" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "primaryPosition" "PlayerPosition" NOT NULL,
    "secondaryPosition" "PlayerPosition",
    "dominantFoot" "DominantFoot" NOT NULL,
    "heightCm" INTEGER NOT NULL,
    "competitiveLevel" "CompetitiveLevel" NOT NULL,
    "currentClub" TEXT,
    "availability" "PlayerAvailability" NOT NULL,
    "bio" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PlayerProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GuardianProfile" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "onboardingIntent" "GuardianOnboardingIntent" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GuardianProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GuardianPlayer" (
    "id" TEXT NOT NULL,
    "guardianProfileId" TEXT NOT NULL,
    "playerProfileId" TEXT NOT NULL,
    "status" "GuardianPlayerStatus" NOT NULL DEFAULT 'PENDING',
    "relationshipLabel" TEXT,
    "verifiedAt" TIMESTAMP(3),
    "revokedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GuardianPlayer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ScoutProfile" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "professionalFunction" "ScoutProfessionalFunction" NOT NULL,
    "experience" "ScoutExperienceBand" NOT NULL,
    "claimedInstitutionName" TEXT,
    "accessStatus" "ScoutAccessStatus" NOT NULL DEFAULT 'UNLINKED',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ScoutProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Institution" (
    "id" TEXT NOT NULL,
    "accountUserId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "status" "InstitutionStatus" NOT NULL DEFAULT 'PENDING',
    "state" TEXT,
    "city" TEXT,
    "website" TEXT,
    "verifiedAt" TIMESTAMP(3),
    "createdByAdminId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Institution_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "InstitutionScout" (
    "id" TEXT NOT NULL,
    "institutionId" TEXT NOT NULL,
    "scoutProfileId" TEXT NOT NULL,
    "status" "InstitutionScoutStatus" NOT NULL DEFAULT 'PENDING',
    "requestedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "reviewedAt" TIMESTAMP(3),
    "revokedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "InstitutionScout_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LegalDocument" (
    "id" TEXT NOT NULL,
    "type" "LegalDocumentType" NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LegalDocument_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LegalDocumentVersion" (
    "id" TEXT NOT NULL,
    "documentId" TEXT NOT NULL,
    "version" TEXT NOT NULL,
    "effectiveAt" TIMESTAMP(3) NOT NULL,
    "publishedAt" TIMESTAMP(3),
    "isActive" BOOLEAN NOT NULL DEFAULT false,
    "contentHash" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LegalDocumentVersion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LegalAcceptance" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "documentVersionId" TEXT NOT NULL,
    "acceptedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "evidenceReference" TEXT,

    CONSTRAINT "LegalAcceptance_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ConsentRecord" (
    "id" TEXT NOT NULL,
    "subjectUserId" TEXT NOT NULL,
    "guardianUserId" TEXT,
    "type" "ConsentType" NOT NULL,
    "status" "ConsentStatus" NOT NULL DEFAULT 'PENDING',
    "documentVersionId" TEXT,
    "grantedAt" TIMESTAMP(3),
    "revokedAt" TIMESTAMP(3),
    "scope" TEXT,
    "evidenceReference" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ConsentRecord_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "User_role_idx" ON "User"("role");

-- CreateIndex
CREATE INDEX "User_status_idx" ON "User"("status");

-- CreateIndex
CREATE UNIQUE INDEX "PlayerProfile_userId_key" ON "PlayerProfile"("userId");

-- CreateIndex
CREATE INDEX "PlayerProfile_primaryPosition_idx" ON "PlayerProfile"("primaryPosition");

-- CreateIndex
CREATE INDEX "PlayerProfile_state_idx" ON "PlayerProfile"("state");

-- CreateIndex
CREATE INDEX "PlayerProfile_state_city_idx" ON "PlayerProfile"("state", "city");

-- CreateIndex
CREATE INDEX "PlayerProfile_availability_idx" ON "PlayerProfile"("availability");

-- CreateIndex
CREATE INDEX "PlayerProfile_accessStatus_idx" ON "PlayerProfile"("accessStatus");

-- CreateIndex
CREATE UNIQUE INDEX "GuardianProfile_userId_key" ON "GuardianProfile"("userId");

-- CreateIndex
CREATE INDEX "GuardianProfile_state_idx" ON "GuardianProfile"("state");

-- CreateIndex
CREATE INDEX "GuardianPlayer_playerProfileId_idx" ON "GuardianPlayer"("playerProfileId");

-- CreateIndex
CREATE INDEX "GuardianPlayer_status_idx" ON "GuardianPlayer"("status");

-- CreateIndex
CREATE UNIQUE INDEX "GuardianPlayer_guardianProfileId_playerProfileId_key" ON "GuardianPlayer"("guardianProfileId", "playerProfileId");

-- CreateIndex
CREATE UNIQUE INDEX "ScoutProfile_userId_key" ON "ScoutProfile"("userId");

-- CreateIndex
CREATE INDEX "ScoutProfile_state_idx" ON "ScoutProfile"("state");

-- CreateIndex
CREATE INDEX "ScoutProfile_accessStatus_idx" ON "ScoutProfile"("accessStatus");

-- CreateIndex
CREATE UNIQUE INDEX "Institution_accountUserId_key" ON "Institution"("accountUserId");

-- CreateIndex
CREATE UNIQUE INDEX "Institution_slug_key" ON "Institution"("slug");

-- CreateIndex
CREATE INDEX "Institution_status_idx" ON "Institution"("status");

-- CreateIndex
CREATE INDEX "Institution_state_idx" ON "Institution"("state");

-- CreateIndex
CREATE INDEX "InstitutionScout_scoutProfileId_idx" ON "InstitutionScout"("scoutProfileId");

-- CreateIndex
CREATE INDEX "InstitutionScout_status_idx" ON "InstitutionScout"("status");

-- CreateIndex
CREATE UNIQUE INDEX "InstitutionScout_institutionId_scoutProfileId_key" ON "InstitutionScout"("institutionId", "scoutProfileId");

-- CreateIndex
CREATE UNIQUE INDEX "LegalDocument_type_key" ON "LegalDocument"("type");

-- CreateIndex
CREATE UNIQUE INDEX "LegalDocument_slug_key" ON "LegalDocument"("slug");

-- CreateIndex
CREATE INDEX "LegalDocumentVersion_documentId_idx" ON "LegalDocumentVersion"("documentId");

-- CreateIndex
CREATE INDEX "LegalDocumentVersion_isActive_idx" ON "LegalDocumentVersion"("isActive");

-- CreateIndex
CREATE UNIQUE INDEX "LegalDocumentVersion_documentId_version_key" ON "LegalDocumentVersion"("documentId", "version");

-- CreateIndex
CREATE INDEX "LegalAcceptance_userId_idx" ON "LegalAcceptance"("userId");

-- CreateIndex
CREATE INDEX "LegalAcceptance_documentVersionId_idx" ON "LegalAcceptance"("documentVersionId");

-- CreateIndex
CREATE UNIQUE INDEX "LegalAcceptance_userId_documentVersionId_key" ON "LegalAcceptance"("userId", "documentVersionId");

-- CreateIndex
CREATE INDEX "ConsentRecord_subjectUserId_idx" ON "ConsentRecord"("subjectUserId");

-- CreateIndex
CREATE INDEX "ConsentRecord_guardianUserId_idx" ON "ConsentRecord"("guardianUserId");

-- CreateIndex
CREATE INDEX "ConsentRecord_type_idx" ON "ConsentRecord"("type");

-- CreateIndex
CREATE INDEX "ConsentRecord_status_idx" ON "ConsentRecord"("status");

-- AddForeignKey
ALTER TABLE "PlayerProfile" ADD CONSTRAINT "PlayerProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GuardianProfile" ADD CONSTRAINT "GuardianProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GuardianPlayer" ADD CONSTRAINT "GuardianPlayer_guardianProfileId_fkey" FOREIGN KEY ("guardianProfileId") REFERENCES "GuardianProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "GuardianPlayer" ADD CONSTRAINT "GuardianPlayer_playerProfileId_fkey" FOREIGN KEY ("playerProfileId") REFERENCES "PlayerProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ScoutProfile" ADD CONSTRAINT "ScoutProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Institution" ADD CONSTRAINT "Institution_accountUserId_fkey" FOREIGN KEY ("accountUserId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Institution" ADD CONSTRAINT "Institution_createdByAdminId_fkey" FOREIGN KEY ("createdByAdminId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InstitutionScout" ADD CONSTRAINT "InstitutionScout_institutionId_fkey" FOREIGN KEY ("institutionId") REFERENCES "Institution"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InstitutionScout" ADD CONSTRAINT "InstitutionScout_scoutProfileId_fkey" FOREIGN KEY ("scoutProfileId") REFERENCES "ScoutProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LegalDocumentVersion" ADD CONSTRAINT "LegalDocumentVersion_documentId_fkey" FOREIGN KEY ("documentId") REFERENCES "LegalDocument"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LegalAcceptance" ADD CONSTRAINT "LegalAcceptance_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LegalAcceptance" ADD CONSTRAINT "LegalAcceptance_documentVersionId_fkey" FOREIGN KEY ("documentVersionId") REFERENCES "LegalDocumentVersion"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ConsentRecord" ADD CONSTRAINT "ConsentRecord_subjectUserId_fkey" FOREIGN KEY ("subjectUserId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ConsentRecord" ADD CONSTRAINT "ConsentRecord_guardianUserId_fkey" FOREIGN KEY ("guardianUserId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ConsentRecord" ADD CONSTRAINT "ConsentRecord_documentVersionId_fkey" FOREIGN KEY ("documentVersionId") REFERENCES "LegalDocumentVersion"("id") ON DELETE SET NULL ON UPDATE CASCADE;

/*
  Warnings:

  - Added the required column `action` to the `LegalAcceptance` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "LegalRecordAction" AS ENUM ('ACCEPTED', 'ACKNOWLEDGED');

-- AlterEnum
ALTER TYPE "ConsentType" ADD VALUE 'INSTITUTION_DATA_TRANSFER';

-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "LegalDocumentType" ADD VALUE 'PRIVACY_NOTICE_SIMPLIFIED';
ALTER TYPE "LegalDocumentType" ADD VALUE 'INSTITUTION_SCOUT_DATA_AGREEMENT';

-- AlterTable
ALTER TABLE "LegalAcceptance" ADD COLUMN     "acceptanceMethod" TEXT,
ADD COLUMN     "action" "LegalRecordAction" NOT NULL;

-- AlterTable
ALTER TABLE "LegalDocumentVersion" ADD COLUMN     "contentText" TEXT;

-- CreateIndex
CREATE INDEX "LegalAcceptance_action_idx" ON "LegalAcceptance"("action");

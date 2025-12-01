/*
  Warnings:

  - You are about to drop the column `revenueRange` on the `Company` table. All the data in the column will be lost.
  - You are about to drop the column `scheduledAt` on the `Event` table. All the data in the column will be lost.
  - You are about to drop the column `source` on the `Event` table. All the data in the column will be lost.
  - You are about to drop the column `checks` on the `Message` table. All the data in the column will be lost.
  - You are about to drop the column `finishedAt` on the `Run` table. All the data in the column will be lost.
  - Made the column `status` on table `Event` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Lead" ADD COLUMN "seniority" TEXT;

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Company" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "domain" TEXT NOT NULL,
    "size" TEXT,
    "revenue" TEXT,
    "techStack" TEXT,
    "signals" TEXT,
    "websiteSummary" TEXT,
    "verifiedAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Company" ("createdAt", "domain", "id", "name", "signals", "size", "techStack", "updatedAt", "verifiedAt", "websiteSummary") SELECT "createdAt", "domain", "id", "name", "signals", "size", "techStack", "updatedAt", "verifiedAt", "websiteSummary" FROM "Company";
DROP TABLE "Company";
ALTER TABLE "new_Company" RENAME TO "Company";
CREATE UNIQUE INDEX "Company_domain_key" ON "Company"("domain");
CREATE TABLE "new_Event" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "runId" TEXT,
    "leadId" TEXT,
    "messageId" TEXT,
    "type" TEXT NOT NULL,
    "scheduledFor" DATETIME,
    "status" TEXT NOT NULL,
    "metadata" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Event_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "Lead" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Event_messageId_fkey" FOREIGN KEY ("messageId") REFERENCES "Message" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Event_runId_fkey" FOREIGN KEY ("runId") REFERENCES "Run" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Event" ("createdAt", "id", "leadId", "status", "type") SELECT "createdAt", "id", "leadId", "status", "type" FROM "Event";
DROP TABLE "Event";
ALTER TABLE "new_Event" RENAME TO "Event";
CREATE TABLE "new_Message" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "leadId" TEXT NOT NULL,
    "runId" TEXT,
    "channel" TEXT NOT NULL,
    "variant" INTEGER NOT NULL,
    "text" TEXT NOT NULL,
    "qualityScore" INTEGER,
    "qualityChecks" TEXT,
    "toneProfile" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Message_leadId_fkey" FOREIGN KEY ("leadId") REFERENCES "Lead" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Message" ("channel", "createdAt", "id", "leadId", "qualityScore", "text", "toneProfile", "variant") SELECT "channel", "createdAt", "id", "leadId", "qualityScore", "text", "toneProfile", "variant" FROM "Message";
DROP TABLE "Message";
ALTER TABLE "new_Message" RENAME TO "Message";
CREATE TABLE "new_Run" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "params" TEXT NOT NULL,
    "mode" TEXT NOT NULL,
    "stepStatuses" TEXT,
    "startedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completedAt" DATETIME,
    "duration" INTEGER
);
INSERT INTO "new_Run" ("id", "mode", "params", "startedAt", "stepStatuses") SELECT "id", "mode", "params", "startedAt", "stepStatuses" FROM "Run";
DROP TABLE "Run";
ALTER TABLE "new_Run" RENAME TO "Run";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

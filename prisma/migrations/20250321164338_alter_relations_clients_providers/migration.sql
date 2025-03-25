/*
  Warnings:

  - You are about to drop the column `provider_id` on the `Appointment` table. All the data in the column will be lost.
  - You are about to drop the column `user_id` on the `Appointment` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[date,providerId]` on the table `Appointment` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `clientId` to the `Appointment` table without a default value. This is not possible if the table is not empty.
  - Added the required column `providerId` to the `Appointment` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "UserTypes" AS ENUM ('CLIENT', 'PROVIDER');

-- DropForeignKey
ALTER TABLE "Appointment" DROP CONSTRAINT "Appointment_provider_id_fkey";

-- DropForeignKey
ALTER TABLE "Appointment" DROP CONSTRAINT "Appointment_user_id_fkey";

-- DropIndex
DROP INDEX "Appointment_date_provider_id_key";

-- AlterTable
ALTER TABLE "Appointment" DROP COLUMN "provider_id",
DROP COLUMN "user_id",
ADD COLUMN     "clientId" TEXT NOT NULL,
ADD COLUMN     "providerId" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Appointment_date_providerId_key" ON "Appointment"("date", "providerId");

-- AddForeignKey
ALTER TABLE "Appointment" ADD CONSTRAINT "Appointment_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Appointment" ADD CONSTRAINT "Appointment_providerId_fkey" FOREIGN KEY ("providerId") REFERENCES "Provider"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

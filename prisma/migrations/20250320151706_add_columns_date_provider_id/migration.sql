/*
  Warnings:

  - A unique constraint covering the columns `[date,provider_id]` on the table `Appointment` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Appointment_date_provider_id_key" ON "Appointment"("date", "provider_id");

/*
  Warnings:

  - You are about to alter the column `hours` on the `Subject` table. The data in that column could be lost. The data in that column will be cast from `DoublePrecision` to `Integer`.

*/
-- AlterTable
ALTER TABLE "Subject" ALTER COLUMN "code" SET DATA TYPE TEXT,
ALTER COLUMN "hours" SET DATA TYPE INTEGER;

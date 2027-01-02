-- Baseline for pre-Prisma Neon database. Existing data is preserved; this is
-- marked applied via `prisma migrate resolve` when migrate deploy hits P3005.
CREATE TABLE IF NOT EXISTS "app_test_entries" (
  "id" SERIAL NOT NULL,
  "note" TEXT,
  "created_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "app_test_entries_pkey" PRIMARY KEY ("id")
);

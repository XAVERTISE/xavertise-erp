-- Auth tables are new in Day 1; convert PKs to UUID. app_test_entries preserved untouched.
ALTER TABLE "users" DROP CONSTRAINT "users_company_id_fkey";
ALTER TABLE "companies" ALTER COLUMN "id" TYPE UUID USING gen_random_uuid();
ALTER TABLE "users" ALTER COLUMN "id" TYPE UUID USING gen_random_uuid();
ALTER TABLE "users" ALTER COLUMN "company_id" TYPE UUID USING gen_random_uuid();
ALTER TABLE "users" ADD CONSTRAINT "users_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "companies"("id") ON DELETE CASCADE ON UPDATE CASCADE;

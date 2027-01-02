-- Super Admin companies CRUD fields
ALTER TABLE "companies" ADD COLUMN IF NOT EXISTS "description" TEXT;
ALTER TABLE "companies" ADD COLUMN IF NOT EXISTS "logo_url" TEXT;
ALTER TABLE "companies" ADD COLUMN IF NOT EXISTS "employee_strength" INTEGER;

-- Bootstrap: if no platform super admin exists yet, promote the owner of the
-- earliest-created company. Additional super admins can be granted by setting
-- users.role='super-admin' or the SUPER_ADMIN_EMAILS environment variable.
UPDATE "users" SET "role" = 'super-admin'
WHERE "id" = (
  SELECT u."id" FROM "users" u
  JOIN "companies" c ON c."id" = u."company_id"
  ORDER BY c."created_at" ASC, u."created_at" ASC
  LIMIT 1
)
AND NOT EXISTS (SELECT 1 FROM "users" WHERE "role" = 'super-admin');

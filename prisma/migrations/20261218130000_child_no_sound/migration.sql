-- "No sound needed" mode (sign-language phase 4): a per-child switch, set on
-- the English child page (app/[locale]/dashboard/[id]) and read by the games
-- and the story reader through GET /api/children. Written by hand and checked
-- with `prisma migrate diff --from-schema-datamodel/--to-schema-datamodel`
-- (no database). Existing children get false (mode off).
-- Apply with `prisma migrate deploy` BEFORE deploying the code: Prisma reads
-- every ChildProfile column, so the dashboard fails until the column exists.

-- AlterTable
ALTER TABLE "ChildProfile" ADD COLUMN "noSound" BOOLEAN NOT NULL DEFAULT false;

-- DropForeignKey
ALTER TABLE "attachments" DROP CONSTRAINT "attachments_author_id_fkey";

-- AlterTable
ALTER TABLE "attachments" ALTER COLUMN "author_id" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "attachments" ADD CONSTRAINT "attachments_author_id_fkey" FOREIGN KEY ("author_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

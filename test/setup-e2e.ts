import { execSync } from "child_process";
import { randomUUID } from "crypto";
import { config } from "dotenv";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "generated/prisma/client";
import { DomainEvents } from "@/core/events/domain-events";
import { Redis } from "ioredis";
import { envSchema } from "@/infra/env/env";

config({ path: ".env", override: true });
config({ path: ".env.test", override: true });

const env = envSchema.parse(process.env);
env.CLOUDFLARE_ENDPOINT ??= "https://mock.cloudflare.local";
env.CLOUDFLARE_ACCESS_KEY_ID ??= "mock-access-key";
env.CLOUDFLARE_SECRET_ACCESS_KEY ??= "mock-secret-key";
env.CLOUDFLARE_ACCOUNT_ID ??= "mock-account-id";
env.CLOUDFLARE_BUCKET_NAME ??= "mock-bucket";

const redis = new Redis({
  host: env.REDIS_HOST,
  port: env.REDIS_PORT,
  db: env.REDIS_DB,
});

const generateUniqueDatabaseUrl = (schemaId: string) => {
  if (!env.DATABASE_URL) {
    throw new Error("Please provide a database url env var");
  }
  const url = new URL(env.DATABASE_URL);
  url.searchParams.set("schema", schemaId);

  return url.toString();
};

const schemaId = randomUUID();
const databaseUrl = generateUniqueDatabaseUrl(schemaId);
env.DATABASE_URL = databaseUrl;
process.env.DATABASE_URL = databaseUrl;

const prisma = new PrismaClient({
  adapter: new PrismaPg(
    { connectionString: databaseUrl },
    { schema: schemaId },
  ),
});

beforeAll(async () => {
  execSync("npx prisma migrate deploy");
  DomainEvents.shouldRun = false;
  await redis.flushdb();
});

afterAll(async () => {
  await prisma.$executeRawUnsafe(`DROP SCHEMA IF EXISTS "${schemaId}" CASCADE`);
  await prisma.$disconnect();
});

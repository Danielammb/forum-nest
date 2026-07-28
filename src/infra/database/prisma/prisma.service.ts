import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "generated/prisma/client";

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    const url = new URL(process.env.DATABASE_URL as string);
    const schema = url.searchParams.get("schema") ?? undefined;
    const adapter = new PrismaPg(
      { connectionString: url.toString() },
      schema ? { schema } : undefined,
    );
    super({ adapter, log: ["warn", "error"] });
  }

  onModuleDestroy() {
    return this.$disconnect();
  }

  onModuleInit() {
    return this.$connect();
  }
}

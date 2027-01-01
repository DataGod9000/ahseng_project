import { defineConfig } from "prisma/config";

try {
  process.loadEnvFile();
} catch {
  // No .env file: containers pass configuration through the environment.
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  // `prisma generate` never connects, so a placeholder keeps image builds secret-free.
  datasource: { url: process.env.DATABASE_URL ?? "postgresql://unused@localhost:5432/unused" },
});

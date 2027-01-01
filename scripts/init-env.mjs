// Creates a local .env with freshly generated secrets. Never overwrites an existing file.
import { randomBytes } from "node:crypto";
import { existsSync, writeFileSync } from "node:fs";

if (existsSync(".env")) {
  console.log(".env already exists; left unchanged.");
} else {
  const dbPassword = randomBytes(24).toString("hex");
  writeFileSync(
    ".env",
    [
      "APP_BASE_URL=http://localhost:3000",
      `POSTGRES_PASSWORD=${dbPassword}`,
      `DATABASE_URL=postgresql://wedding:${dbPassword}@localhost:5433/wedding`,
      `AUTH_SECRET=${randomBytes(32).toString("base64url")}`,
      "",
    ].join("\n"),
  );
  console.log(".env created with new local secrets.");
}

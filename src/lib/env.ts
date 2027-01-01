import { z } from "zod";

const schema = z.object({
  DATABASE_URL: z.string().startsWith("postgresql://"),
});

/** Validated server configuration. Read lazily so builds do not need secrets. */
export function env() {
  const parsed = schema.safeParse(process.env);
  if (!parsed.success) {
    // Report variable names only: values may be secrets.
    const names = parsed.error.issues.map((issue) => issue.path.join(".")).join(", ");
    throw new Error(`Invalid or missing environment variables: ${names}`);
  }
  return parsed.data;
}

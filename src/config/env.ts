import { z } from 'zod';

const envSchema = z.object({
  SITE_URL: z.url().optional(),
  APP_ENV: z.enum(['development', 'staging', 'production']).optional(),
  API_URL: z.url().optional()
});

const result = envSchema.safeParse({
  SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || undefined,
  APP_ENV: process.env.NEXT_PUBLIC_APP_ENV || undefined,
  API_URL: process.env.NEXT_PUBLIC_API_URL || undefined
});

if (!result.success) {
  throw new Error(
    `Invalid environment variables (check the NEXT_PUBLIC_ names in .env):\n${z.prettifyError(result.error)}`
  );
}

export const env = result.data;

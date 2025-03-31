/* eslint-disable @typescript-eslint/naming-convention */
import { config } from 'dotenv';
import { expand } from 'dotenv-expand';
import { z, ZodError } from 'zod';

expand(config());

const EnvironmentSchema = z
  .object({
    NODE_ENV: z.string().default('development'),
    PORT: z.coerce.number().default(9999),
    LOG_LEVEL: z
      .enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace'])
      .default('info'),
    DATABASE_URL: z.string().url(),
    ALLOWED_ORIGINS: z
      .string()
      .optional()
      .transform((value, context) => {
        const values = value?.split(';');

        if (!values) {
          return [];
        }

        const { success, data } = z
          .array(z.string().url())
          .optional()
          .safeParse(values);

        if (success) {
          return data;
        }
        context.addIssue({
          code: 'invalid_string',
          message: 'Origin must be a valid URL',
          validation: 'url',
        });

        return [];
      }),
    SENTRY_DSN: z.string().url().optional(),
  })
  .superRefine((input, context) => {
    if (input.NODE_ENV === 'production' && !input.SENTRY_DSN) {
      context.addIssue({
        code: z.ZodIssueCode.invalid_type,
        expected: 'string',
        received: 'undefined',
        path: ['SENTRY_DSN'],
        message: 'SENTRY_DSN must be defined in production',
      });
    }
  });

export type Environment = z.infer<typeof EnvironmentSchema>;

// eslint-disable-next-line import-x/no-mutable-exports
let environment: Environment;

try {
  environment = EnvironmentSchema.parse(process.env);
} catch (error: unknown) {
  // eslint-disable-next-line no-console
  console.error('❌ Invalid environment configuration: ');
  const zodError = error as ZodError;
  // eslint-disable-next-line no-console
  console.error(zodError.flatten().fieldErrors);
  // eslint-disable-next-line unicorn/no-process-exit
  process.exit(1);
}

export default environment;

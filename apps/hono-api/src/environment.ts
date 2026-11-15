import type { ZodError } from 'zod';
import { config } from '@dotenvx/dotenvx';
import { z } from 'zod';

config({
  quiet: true,
  ignore: ['MISSING_ENV_FILE'],
});

const EnvironmentSchema = z
  .object({
    NODE_ENV: z.string().default('development'),
    PORT: z.coerce.number().default(9999),
    LOG_LEVEL: z
      .enum([
        'fatal',
        'error',
        'warn',
        'info',
        'debug',
        'trace',
      ])
      .default('info'),
    DATA_DIRECTORY: z.string().default('./data'),
    DATABASE_URL: z.union([
      z.string().refine(value => value.startsWith('file:')),
      z.url(),
    ]),
    ALLOWED_ORIGINS: z
      .string()
      .optional()
      .transform((value, context) => {
        const values = value?.split(';');

        if (!values) {
          return [];
        }

        const { success, data } = z
          .array(z.url())
          .optional()
          .safeParse(values);

        if (success) {
          return data;
        }
        context.issues.push({
          code: 'custom',
          message: 'Origin must be a valid URL',
          input: value,
        });

        return [];
      }),
  });

export type Environment = z.infer<typeof EnvironmentSchema>;

// eslint-disable-next-line import/no-mutable-exports
let environment: Environment;

try {
  environment = EnvironmentSchema.parse(process.env);
} catch (error: unknown) {
  console.error('❌ Invalid environment configuration: ');
  const zodError = error as ZodError;
  console.error(z.prettifyError(zodError));
  process.exit(1);
}

export default environment;

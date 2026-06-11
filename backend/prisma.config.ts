import 'dotenv/config'; // ◄── This must stay at the absolute top
import { defineConfig, env } from 'prisma/config';

export default defineConfig({
  schema: './prisma/schema.prisma',
  datasource: {
    url: env('DATABASE_URL'), // ◄── Wrapped correctly inside the datasource block!
  },
});
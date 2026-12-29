import 'dotenv/config';
import { drizzle } from 'drizzle-orm/postgres';
import { relations } from './relation';

export const db = drizzle({
  connection: {
    url: process.env.DATABASE_URL!,
    ssl: 'require',
  },
  relations,
});
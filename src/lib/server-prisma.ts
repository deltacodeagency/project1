import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/index.js';

type PrismaGlobal = typeof globalThis & {
  __dreamsposPrisma?: PrismaClient;
};

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is not configured. Add it to the Vercel project environment variables.');
}

const globalForPrisma = globalThis as PrismaGlobal;

export const prisma = globalForPrisma.__dreamsposPrisma || new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

// Reuse the client when the local development server reloads modules.
if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.__dreamsposPrisma = prisma;
}

export default prisma;

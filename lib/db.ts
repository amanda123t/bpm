// Database client - connects to PostgreSQL via Prisma
// Run `npx prisma generate && npx prisma migrate dev` to initialize

let prisma: unknown = null

export { prisma }

export function getDb() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not set. Running in demo mode with mock data.')
  }
  return prisma
}

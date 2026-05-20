// Prisma configuration for this project. Using plain object and process.env to avoid
// module resolution issues when running the Prisma CLI under Bun.

export default {
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env.DATABASE_URL,
  },
};

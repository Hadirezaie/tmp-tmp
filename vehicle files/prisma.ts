import { PrismaClient } from "@prisma/client"

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// Create Prisma Client with error handling
const prismaClientSingleton = () => {
  return new PrismaClient({
    log: ['query', 'error', 'warn'],
  })
}

export const prisma = globalForPrisma.prisma ?? prismaClientSingleton()

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma

// Alternative error handling approach
prisma.$extends({
  query: {
    async $allOperations({ operation, model, args, query }) {
      try {
        const start = Date.now()
        const result = await query(args)
        const end = Date.now()
        console.log(`Prisma ${model}.${operation} took ${end - start}ms`)
        return result
      } catch (error) {
        console.error(`Prisma error in ${model}.${operation}:`, error)
        throw error
      }
    },
  },
})
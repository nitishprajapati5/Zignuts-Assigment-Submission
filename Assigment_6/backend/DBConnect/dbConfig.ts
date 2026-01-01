import { PrismaClient } from "../generated/prisma/client";



const db = new PrismaClient({
    log: ["query", "info", "warn", "error"],
});

export default db;
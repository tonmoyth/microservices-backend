import dist = require("@prisma/adapter-pg");
import _default = require("@prisma/client");
import "dotenv/config";



const connectionString = `${process.env.DATABASE_URL}`;

const adapter = new dist.PrismaPg({ connectionString });
const prisma = new _default.PrismaClient({ adapter });

export { prisma };
import { createRequire as _createRequire } from "module";
const __require = _createRequire(import.meta.url);
const dist = __require("@prisma/adapter-pg");
const _default = __require("@prisma/client");
import "dotenv/config";
const connectionString = `${process.env.DATABASE_URL}`;
const adapter = new dist.PrismaPg({ connectionString });
const prisma = new _default.PrismaClient({ adapter });
export { prisma };
//# sourceMappingURL=db.js.map
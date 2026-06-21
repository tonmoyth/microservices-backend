import dist = require("@prisma/adapter-pg");
import _default = require("@prisma/client");
import "dotenv/config";
declare const prisma: _default.PrismaClient<{
    adapter: dist.PrismaPg;
}, never, import("@prisma/client/runtime/client").DefaultArgs>;
export { prisma };

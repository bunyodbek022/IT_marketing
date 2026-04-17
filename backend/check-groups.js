const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function main() {
  const groups = await prisma.group.findMany({
    include: { course: true }
  });
  console.log('Groups in DB:', JSON.stringify(groups, null, 2));
}
main().finally(() => prisma.$disconnect());

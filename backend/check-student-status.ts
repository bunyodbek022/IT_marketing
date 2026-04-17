import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  const student = await prisma.student.findFirst({
    where: { phone: '+998932345467' }
  });
  console.log('Student by Phone:', JSON.stringify(student, null, 2));
}
main().finally(() => prisma.$disconnect());

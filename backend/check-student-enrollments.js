const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
async function main() {
  const student = await prisma.student.findFirst({
    where: { name: 'karim' },
    include: { enrollments: { include: { course: true, group: true } } }
  });
  console.log('Student Info:', JSON.stringify(student, null, 2));
}
main().finally(() => prisma.$disconnect());

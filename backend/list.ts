import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  const admins = await prisma.admin.findMany();
  console.log("Admins:", admins);
  const students = await prisma.student.findMany();
  console.log("Students:", students);
}
main().finally(() => prisma.$disconnect());

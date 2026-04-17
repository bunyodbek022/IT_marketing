import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  try {
    const student = await prisma.student.create({
      data: {
        name: "Test User",
        phone: "+998901234567",
        username: "testuser",
        password: "password",
        role: "STUDENT"
      }
    });
    console.log("Success", student);
  } catch (e) {
    console.error("Prisma error:", e);
  }
}
main().finally(() => prisma.$disconnect());

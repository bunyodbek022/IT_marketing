import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const existing = await prisma.course.findMany();
  if (existing.length === 0) {
    await prisma.course.createMany({
      data: [
        { title: 'Backend Development', description: 'Python kursi', price: 1000000 },
        { title: 'Frontend Development', description: 'React kursi', price: 300000 },
        { title: 'Kiber Xavfsizlik', description: 'Asosiy xavfsizlik', price: 1000000 }
      ]
    });
    console.log('Seeded courses!');
  } else {
    console.log('Courses already exist');
  }
}
main().finally(() => prisma.$disconnect());

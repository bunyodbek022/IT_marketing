import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StudentService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: any) {
    return this.prisma.student.create({ data });
  }

  async findAll() {
    return this.prisma.student.findMany({
      include: { enrollments: { include: { course: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    return this.prisma.student.findUnique({
      where: { id },
      include: { enrollments: { include: { course: true } } },
    });
  }

  async findByUsername(username: string) {
    return this.prisma.student.findUnique({ where: { username } });
  }

  async update(id: string, data: any) {
    return this.prisma.student.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.student.delete({ where: { id } });
  }
}

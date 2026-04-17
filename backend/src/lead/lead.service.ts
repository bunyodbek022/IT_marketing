import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LeadService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: any) {
    return this.prisma.lead.create({ data });
  }

  async findAll() {
    return this.prisma.lead.findMany({
      include: { course: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    return this.prisma.lead.findUnique({
      where: { id },
      include: { course: true },
    });
  }

  async updateStatus(id: string, status: any) {
    return this.prisma.lead.update({ where: { id }, data: { status } });
  }

  async approveLead(id: string, groupId: string) {
    const lead = await this.prisma.lead.findUnique({ where: { id } });
    if (!lead || !lead.courseId) {
      throw new BadRequestException("Ariza noto'g'ri yoki kurs tanlanmagan");
    }

    const student = await this.prisma.student.findUnique({
      where: { phone: lead.phone },
    });

    if (student) {
      await this.prisma.enrollment.upsert({
        where: {
          studentId_courseId: {
            studentId: student.id,
            courseId: lead.courseId,
          },
        },
        update: { status: 'TRIAL', groupId },
        create: {
          studentId: student.id,
          courseId: lead.courseId,
          groupId,
          status: 'TRIAL',
        },
      });

      // Activate student account so they can now login
      await this.prisma.student.update({
        where: { id: student.id },
        data: { status: 'ACTIVE' },
      });
    }

    return this.prisma.lead.update({ where: { id }, data: { status: 'ACCEPTED' } });
  }

  async remove(id: string) {
    return this.prisma.lead.delete({ where: { id } });
  }
}

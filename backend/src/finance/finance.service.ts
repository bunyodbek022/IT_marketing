import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class FinanceService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: any) {
    return this.prisma.finance.create({ data });
  }

  async findAll() {
    return this.prisma.finance.findMany({
      orderBy: { date: 'desc' },
    });
  }

  async findOne(id: string) {
    return this.prisma.finance.findUnique({ where: { id } });
  }

  async update(id: string, data: any) {
    return this.prisma.finance.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.finance.delete({ where: { id } });
  }
}

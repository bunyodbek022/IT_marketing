import { Controller, Get, Post, Body, Req, UseGuards } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuthGuard } from '../auth/guards/auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@Controller('student-dashboard')
@UseGuards(AuthGuard, RolesGuard)
@Roles(Role.STUDENT)
export class StudentDashboardController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('courses')
  async getMyCourses(@Req() req: any) {
    const studentId = req.user.id;
    return this.prisma.enrollment.findMany({
      where: { 
        studentId, 
        status: { in: ['ACTIVE', 'TRIAL'] } 
      },
      include: { course: true },
    });
  }

  @Get('groups')
  async getMyGroups(@Req() req: any) {
    const studentId = req.user.id;
    // Groups are linked via course. Since groups don't have explicit student lists in the basic schema update I did (they link to course),
    // I should find groups for courses the student is active in.
    const activeEnrollments = await this.prisma.enrollment.findMany({
      where: { 
        studentId, 
        status: { in: ['ACTIVE', 'TRIAL'] } 
      },
      select: { courseId: true },
    });
    const courseIds = activeEnrollments.map((e) => e.courseId);

    return this.prisma.group.findMany({
      where: { courseId: { in: courseIds } },
      include: { course: true },
    });
  }

  @Get('assignments')
  async getMyAssignments(@Req() req: any) {
    const studentId = req.user.id;
    const activeEnrollments = await this.prisma.enrollment.findMany({
      where: { 
        studentId, 
        status: { in: ['ACTIVE', 'TRIAL'] } 
      },
      select: { courseId: true },
    });
    const courseIds = activeEnrollments.map((e) => e.courseId);

    const groups = await this.prisma.group.findMany({
      where: { courseId: { in: courseIds } },
      select: { id: true },
    });
    const groupIds = groups.map((g) => g.id);

    return this.prisma.assignment.findMany({
      where: { groupId: { in: groupIds } },
      include: {
        group: { include: { course: true } },
        submissions: { where: { studentId } },
      },
    });
  }

  @Post('submit')
  async submitAssignment(@Req() req: any, @Body() data: any) {
    const studentId = req.user.id;
    return this.prisma.submission.create({
      data: {
        assignmentId: data.assignmentId,
        studentId: studentId,
        textContent: data.textContent,
        fileUrl: data.fileUrl,
        status: 'PENDING',
      },
    });
  }
}

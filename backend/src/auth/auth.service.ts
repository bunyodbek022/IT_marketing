import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { AdminService } from '../admin/admin.service';
import { StudentService } from '../student/student.service';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly adminService: AdminService,
    private readonly studentService: StudentService,
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
  ) {}

  async registerStudent(data: any) {
    // Check if username already exists
    const existingAdmin = await this.adminService.findByUsername(data.username);
    const existingStudent = await this.studentService.findByUsername(
      data.username,
    );

    if (existingAdmin || existingStudent) {
      throw new BadRequestException('Bu username allaqachon mavjud');
    }

    // Hash password
    if (data.password) {
      data.password = await bcrypt.hash(data.password, 10);
    }

    let student: any;
    try {
      student = await this.studentService.create({
        name: data.name,
        phone: data.phone,
        username: data.username,
        password: data.password,
        role: 'STUDENT',
        status: 'PAUSED', // Will be activated after admin approves
      });
    } catch (e: any) {
      // Prisma unique constraint error
      if (e?.code === 'P2002') {
        const field = e?.meta?.target?.includes('phone') ? 'Telefon raqam' : 'Username';
        throw new BadRequestException(`${field} allaqachon ro'yxatdan o'tgan`);
      }
      throw new BadRequestException("Ro'yxatdan o'tishda xatolik yuz berdi");
    }

    // If they registered for a specific course, create a Lead for Admin to approve
    if (data.courseId) {
      // Verify the courseId actually exists in DB (could be a fake localStorage ID)
      const courseExists = await this.prisma.course.findUnique({
        where: { id: data.courseId },
      });

      await this.prisma.lead.create({
        data: {
          name: student.name,
          phone: student.phone,
          courseId: courseExists ? data.courseId : null,
          status: 'NEW',
          note: `Ro'yxatdan o'tgan talaba: ${student.username}`,
        },
      });
    } else {
      // Register without course — still create a lead for admin to see
      await this.prisma.lead.create({
        data: {
          name: student.name,
          phone: student.phone,
          courseId: null,
          status: 'NEW',
          note: `Ro'yxatdan o'tgan talaba: ${student.username}`,
        },
      });
    }

    const payload = {
      id: student.id,
      username: student.username,
      role: student.role,
    };

    return {
      message: "Arizangiz qabul qilindi! Admin tasdiqlashini kuting.",
      pending: true,
      user: {
        id: student.id,
        username: student.username,
        name: student.name,
        status: 'PAUSED',
      },
    };
  }

  async login(data: any) {
    let user: any = await this.adminService.findByUsername(data.username);
    let type = 'ADMIN';

    if (!user) {
      user = await this.studentService.findByUsername(data.username);
      type = 'STUDENT';
    }

    if (!user) {
      console.log(`[Auth] User not found: ${data.username}`);
      throw new UnauthorizedException('Login yoki parol xato');
    }

    // Check if student is pending approval
    if (user.role === 'STUDENT' && user.status === 'PAUSED') {
      console.log(`[Auth] Student ${data.username} is still PAUSED`);
      throw new UnauthorizedException('Hisobingiz hali admin tomonidan tasdiqlanmagan. Iltimos kuting.');
    }

    const isPasswordValid = await bcrypt.compare(data.password, user.password);
    const isFallbackValid = user.password === data.password;

    if (!isPasswordValid && !isFallbackValid) {
      console.log(`[Auth] Invalid password attempt for: ${data.username}`);
      throw new UnauthorizedException('Login yoki parol xato');
    }

    console.log(`[Auth] Successful login: ${data.username} (${user.role})`);

    const payload = { id: user.id, username: user.username, role: user.role };

    return {
      message: 'Muvaffaqiyatli kirdingiz',
      access_token: await this.jwtService.signAsync(payload),
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
        role: user.role,
      },
    };
  }
}

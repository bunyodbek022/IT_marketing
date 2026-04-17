import { Module } from '@nestjs/common';
import { StudentService } from './student.service';
import { StudentController } from './student.controller';
import { StudentDashboardController } from './student-dashboard.controller';

@Module({
  controllers: [StudentController, StudentDashboardController],
  providers: [StudentService],
  exports: [StudentService],
})
export class StudentModule {}

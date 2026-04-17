import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Public } from './decorators/public.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('login')
  login(@Body() data: any) {
    return this.authService.login(data);
  }

  @Public()
  @Post('register')
  register(@Body() data: any) {
    return this.authService.registerStudent(data);
  }
}

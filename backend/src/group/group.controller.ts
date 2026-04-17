import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { GroupService } from './group.service';

@Controller('groups')
export class GroupController {
  constructor(private readonly groupService: GroupService) {}

  @Post()
  create(@Body() data: any) {
    return this.groupService.create(data);
  }

  @Get()
  findAll() {
    return this.groupService.findAll();
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.groupService.remove(id);
  }
}

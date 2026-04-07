import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { Task2Service } from './task2.service';
import { CreateTask2Dto } from './dto/create-task2.dto';
import { UpdateTask2Dto } from './dto/update-task2.dto';

@Controller('task2')
export class Task2Controller {
  constructor(private readonly task2Service: Task2Service) {}

  @Post()
  create(@Body() createTask2Dto: CreateTask2Dto) {
    return this.task2Service.create(createTask2Dto);
  }

  @Get()
  findAll() {
    return this.task2Service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.task2Service.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTask2Dto: UpdateTask2Dto) {
    return this.task2Service.update(+id, updateTask2Dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.task2Service.remove(+id);
  }
}

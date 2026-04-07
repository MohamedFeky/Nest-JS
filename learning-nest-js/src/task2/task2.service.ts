import { Injectable } from '@nestjs/common';
import { CreateTask2Dto } from './dto/create-task2.dto';
import { UpdateTask2Dto } from './dto/update-task2.dto';

@Injectable()
export class Task2Service {
  create(createTask2Dto: CreateTask2Dto) {
    return 'This action adds a new task2';
  }

  findAll() {
    return `This action returns all task2`;
  }

  findOne(id: number) {
    return `This action returns a #${id} task2`;
  }

  update(id: number, updateTask2Dto: UpdateTask2Dto) {
    return `This action updates a #${id} task2`;
  }

  remove(id: number) {
    return `This action removes a #${id} task2`;
  }
}

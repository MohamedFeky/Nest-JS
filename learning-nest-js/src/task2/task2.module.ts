import { Module } from '@nestjs/common';
import { Task2Service } from './task2.service';
import { Task2Controller } from './task2.controller';
import { Task2 } from './entities/task2.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Task2])],
  controllers: [Task2Controller],
  providers: [Task2Service],
})
export class Task2Module {}

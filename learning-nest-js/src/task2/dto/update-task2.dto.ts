import { IsEnum } from 'class-validator';
import { TaskStatus } from '../entities/task2.entity';

export class UpdateTaskStatusDto {
  @IsEnum(TaskStatus, {
    message: `Status must be one of: ${Object.values(TaskStatus).join(', ')}`,
  })
  status!: TaskStatus;
}
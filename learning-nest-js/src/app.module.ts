import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { Task1Module } from './task1/task1.module';

@Module({
  imports: [Task1Module],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

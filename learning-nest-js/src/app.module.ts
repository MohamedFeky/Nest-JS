import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { Task1Module } from './task1/task1.module';

import { TypeOrmModule } from '@nestjs/typeorm';
import { Task2Module } from './task2/task2.module';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'user',
      password: 'password',
      database: 'mydb',
      autoLoadEntities: true,
      synchronize: true,
    }),
    Task1Module,
    Task2Module,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

import { Module } from '@nestjs/common';
import { TasksModule } from './tasks/tasks.module.ts';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TasksModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '614614',
      database: 'task-management',
      autoLoadEntities: true,
      synchronize: true,
    })
  ],
})
export class AppModule {}

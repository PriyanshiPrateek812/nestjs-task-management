import { Module } from '@nestjs/common';
import { TasksModule } from './tasks/tasks.module.ts';

@Module({
  imports: [TasksModule],
})
export class AppModule {}

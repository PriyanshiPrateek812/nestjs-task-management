import { Body, Controller, Get, Post } from '@nestjs/common';
import { TasksService } from './tasks.service.ts';
// import { Task } from './task.model.ts'
// Task is an interface, so it only exists during TypeScript compilation—not at runtime. 
// The compiler error indicates it should be imported as a type. I changed the import in tasks.controller.ts to:
import type { Task } from './task.model.ts';

@Controller('tasks')
export class TasksController {
    // tasksService: TasksService -> public by default
    constructor(private tasksService: TasksService){}

    @Get()
    getAllTasks(): Task[]{
        return this.tasksService.getAllTasks();
    }

    // @Post()
    // createTask(@Body() body): Task{
    //     // console.log('body', body);

    // }
    @Post()
    createTask(
        @Body('title') title: string,
        @Body('description') description: string,
    ): Task{
        // console.log('Title: ', title);
        // console.log('Description: ', description);
        return this.tasksService.createTask(title, description);
    }
}

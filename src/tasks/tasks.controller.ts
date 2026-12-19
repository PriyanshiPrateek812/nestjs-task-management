import { Body, Controller, Delete, Get, Logger, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { TasksService } from './tasks.service.ts';
// import { Task } from './task.model.ts'
// Task is an interface, so it only exists during TypeScript compilation—not at runtime. 
// The compiler error indicates it should be imported as a type. I changed the import in tasks.controller.ts to:
import type { TaskStatus } from './task-status.enum.ts';
import { CreateTaskDto } from './dto/create-task.dto.ts';
import { GetTasksFilterDto } from './dto/get-tasks-filter.dto.ts';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto.ts';
import { Task } from './task.entity.ts';
import { AuthGuard } from '@nestjs/passport';
import { GetUser } from '../auth/get-user.decorator.ts';
import { User } from '../auth/user.entity.ts';

// @Controller('tasks')
// export class TasksController {
//     // tasksService: TasksService -> public by default
//     constructor(private tasksService: TasksService){}

//     //http://localhost:3000/tasks
//     // @Get()
//     // getAllTasks(): Task[]{
//     //     return this.tasksService.getAllTasks();
//     // }

//     @Get()
//     getTasks(@Query() filterDto: GetTasksFilterDto): Task[]{
//         //if we have any filters defined, call tasksService.getTasksWithFilters
//         //otherwise, just get all tasks
//         if(Object.keys(filterDto).length){
//             return this.tasksService.getTasksWithFilter(filterDto);
//         }
//         else return this.tasksService.getAllTasks();
//     }

//     //http://localhost:3000/tasks/id
//     @Get(':id')
//     getTaskById(@Param('id') id: string): Task | undefined{
//         return this.tasksService.getTaskById(id);
//     }

//     // @Post()
//     // createTask(@Body() body): Task{
//     //     // console.log('body', body);

//     // }
//     // @Post()
//     // createTask(
//     //     @Body('title') title: string,
//     //     @Body('description') description: string,
//     // ): Task{
//     //     // console.log('Title: ', title);
//     //     // console.log('Description: ', description);
//     //     return this.tasksService.createTask(title, description);
//     // }
//     @Post()
//     createTask(
//        @Body() createTaskDto: CreateTaskDto
//     ): Task{
//         return this.tasksService.createTask(createTaskDto);
//     }

//     @Delete(':id')
//     deleteTask(@Param('id') id: string): void{
//         return this.tasksService.deleteTask(id);
//     }

//     @Patch(':id/status')
//     updateTaskStatus(
//         @Param('id') id:string, 
//         @Body() updateTaskStatus: UpdateTaskStatusDto,
//     ): Task{
//         const {status} = updateTaskStatus;
//         return this.tasksService.updateTaskStatus(id, status);
//     }

//     @Patch(':id/description')
//     updateTaskDescription(
//         @Param('id') id: string,
//         @Body('description') description: string
//     ) : Task | undefined{
//         return this.tasksService.updateTaskDescription(id, description);
//     }
// }
@Controller('tasks')
@UseGuards(AuthGuard()) //Guards the tasks, so that users who are not logged in, cant do CRUD operations on the tasks
export class TasksController{
    private logger = new Logger('TasksController');
    constructor(private tasksService: TasksService){}

    @Get('/:id')
    getTaskById(
        @Param('id') id: string,
        @GetUser() user: User
    ): Promise<Task>{
        this.logger.verbose(`User "${user.username}" retrieving all tasks.`)
        return this.tasksService.getTaskById(id, user);
    }

    @Post()
    createTask(
        @Body() createTaskDto: CreateTaskDto,
        @GetUser() user: User,
    ): Promise<Task>{
        this.logger.verbose(`User "${user.username}" creating a new task. Data: ${JSON.stringify(createTaskDto)}`);
        return this.tasksService.createTask(createTaskDto, user);
    }

    @Delete('/:id')
    deleteTask(
        @Param('id') id: string,
        @GetUser() user: User
    ): Promise<void>{
        return this.tasksService.deleteTaskById(id, user);
    }

    @Patch(':id/status')
    updateTaskStatus(
        @Param('id') id:string, 
        @Body() updateTaskStatus: UpdateTaskStatusDto,
        @GetUser() user: User
    ): Promise<Task>{
        const {status} = updateTaskStatus;
        return this.tasksService.updateTaskStatus(id, status, user);
    }

    @Get()
    getTasks(
        @Query() filterDto: GetTasksFilterDto,
        @GetUser() user: User,
    ): Promise<Task[]>{
        this.logger.verbose(
            `User "${user.username}" retrieving all tasks. Filters: ${JSON.stringify(filterDto)}.`,
        );
        return this.tasksService.getTasks(filterDto, user);
    }

}
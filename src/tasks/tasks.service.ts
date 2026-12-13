import { Injectable } from '@nestjs/common';
import { Task, TaskStatus } from './task.model.ts';
import { v4 as uuid } from 'uuid';
import { CreateTaskDto } from './dto/create-task.dto.ts';
import { GetTasksFilterDto } from './dto/get-tasks-filter.dto.ts';

@Injectable()
export class TasksService {
    private tasks: Task[] = [];

    //All members are public by default
    getAllTasks(): Task[]{
        return this.tasks;
    }

    getTasksWithFilter(filterDto: GetTasksFilterDto): Task[]{
        const {status, search} = filterDto;

        let tasks = this.getAllTasks();
        if(status){
            tasks = tasks.filter((task)=> task.status===status);
        }
        if(search){
            tasks = tasks.filter((task)=>{
                if(task.title.includes(search) || task.description.includes(search)){
                    return true;
                }
                return false;
            })
        }
        return tasks;   
    }

    //When task is not found, then it will return undefined.
    getTaskById(id: string): Task | undefined{
        return this.tasks.find((task)=> task.id===id);
    }

    createTask(createTaskDto: CreateTaskDto): Task{

        const {title, description} = createTaskDto;

        const task: Task = {
            id: uuid(),
            title,
            description,
            status: TaskStatus.OPEN,
        };

        this.tasks.push(task);
        return task;
    }

    deleteTask(id: string): void{
        this.tasks = this.tasks.filter((task)=>task.id!=id);
    }

    updateTaskStatus(id: string, status: TaskStatus): Task | undefined{
        const task = this.getTaskById(id);
        if(task===undefined) return undefined;
        task.status = status;
        return task;
    }

    updateTaskDescription(id: string, description: string): Task | undefined{
        const task = this.getTaskById(id);
        if(task===undefined) return undefined;
        task.description = description;
        return task;
    }
}

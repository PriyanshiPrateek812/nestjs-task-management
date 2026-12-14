import { Injectable, NotFoundException } from '@nestjs/common';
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
        //validate: status is a valid status and search param is not empty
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
    getTaskById(id: string): Task{
        //if found return task
        // else return 404 error
        const found = this.tasks.find((task)=> task.id===id);
        if(!found) throw new NotFoundException(`The task with ID: ${id} not found!`); //bubbles up to all the places its used and throw a 404 HTTP Response
        return found;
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
        //Like here getTaskById returns an err in case ID is not found  
        const found = this.getTaskById(id);
        this.tasks = this.tasks.filter((task)=>task.id!=found.id);
    }

    updateTaskStatus(id: string, status: TaskStatus): Task{
        //Like here getTaskById returns an err in case ID is not found
        const task = this.getTaskById(id);
        // if(task===undefined) return undefined;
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

import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Task } from './task.entity.ts';
import { CreateTaskDto } from './dto/create-task.dto.ts';
import { TaskStatus } from './task-status.enum.ts';
import { GetTasksFilterDto } from './dto/get-tasks-filter.dto.ts';
import { User } from '../auth/user.entity.ts';


@Injectable()
export class TasksRepository extends Repository<Task> {
  private logger = new Logger('TasksRepository', {timestamp: true});
  constructor(private dataSource: DataSource) {
    super(Task, dataSource.createEntityManager());
  }
  async createTask(createTaskDto: CreateTaskDto, user: User): Promise<Task>{
    const {title, description} = createTaskDto;    
    const task = this.create({
        title,
        description,
        status: TaskStatus.OPEN,
        user,
    });

    await this.save(task);
    return task;
  }
  async getTasks(
    filterDto: GetTasksFilterDto,
    user: User
  ): Promise<Task[]>{
    const {status, search} = filterDto;
    
    const query = this.createQueryBuilder('task'); //task is the table name on which it will work
    query.where({ user });

    if(status){
      // :status {status: 'OPEN'}->:status acts as variable which takes its value from the object provided
      // query.andWhere('task.status = :status', {status: 'OPEN'});
      query.andWhere('task.status = :status', {status});
      //query.andWhere('task.statusANDSTATUS = :status', {status}); ->throws an err
    }
    if(search){
      query.andWhere(
        '(LOWER(task.title) LIKE LOWER(:search) OR LOWER(task.description) LIKE LOWER(:search))',
        { search: `%${search}%` }
      )
    }
    try{
      const tasks = await query.getMany();
      return tasks;
    }
    catch(error){
      this.logger.error(
        `Failed to get takss for user "${user.username}". Filters: ${JSON.stringify(filterDto)}`,
        // error.stack,
      );
      throw new InternalServerErrorException();
    }
  }
}
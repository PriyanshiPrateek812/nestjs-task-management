import { IsEnum, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { TaskStatus } from "../task-status.enum.ts";

export class GetTasksFilterDto{
    @IsOptional()
    //status?: TaskStatus is not going to work at runtime bc TS doesnt exist at runtime hence making it optional with a decorator.
    @IsEnum(TaskStatus)
    status: TaskStatus;

    @IsOptional()
    @IsString()
    search: string;
}
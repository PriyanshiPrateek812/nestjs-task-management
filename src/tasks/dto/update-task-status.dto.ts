import { IsEnum } from "class-validator";
import { TaskStatus } from "../task.model.ts";

export class UpdateTaskStatusDto{
    @IsEnum(TaskStatus)
    status: TaskStatus;
} 
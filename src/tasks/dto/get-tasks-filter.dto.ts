import { TaskStatus } from "../task.model.ts";

export class GetTasksFilterDto{
    status?: TaskStatus;
    search?: string;
}
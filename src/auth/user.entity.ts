import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Task } from "../tasks/task.entity.ts";

@Entity()
export class User{
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({unique: true})
    username: string;

    @Column()
    password: string;

    @OneToMany((_type => Task), (task)=>task.user, {eager: true}) //its going to automatically call the tasks
    tasks: Task[];
}
//1 user -> many tasks
// many tasks -> 1 user
//1 to many relationship
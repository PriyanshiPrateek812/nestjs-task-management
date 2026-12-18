//.entity lets typeORM knows and how to auto load it: autoLoadEntities: true,

import { Column, Entity, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { TaskStatus } from "./task-status.enum.ts";
import { User } from "../auth/user.entity.ts";
import { Exclude } from "class-transformer";

@Entity()
export class Task{
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    title: string;

    @Column()
    description: string;

    @Column()
    status: TaskStatus;

    @ManyToOne((_type)=> User, (user)=>user.tasks, {eager: false})
    @Exclude({ toPlainOnly: true })
    //whenever we return the JSON response, we're going to exclude the user property 
    user: User;
}
//When u hv a relation, one of the sides of that relation can be eager. 
//When eager is set to true-> that means whenever u retrieve the object from the DB,
//whenever we fetch the user, we are going to fetch the tasks with it.
//We dont hv to manually fetch the tasks in a separate DB call or separate line of code.
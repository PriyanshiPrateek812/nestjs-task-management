//We can define a model as a class or an interface.
//An interface is a TS concept that simply enforces the shape of an object upon compilation.
// Therefore, after compilation interfaces are not preserved anymore.
// Classes on the other hand are already supported by JS since ECMAScript 6 and therefore will be preserved.
//Classes are useful when you want to create multiple instances of the same following a blueprint.(Also useful in case of methods)
// export interface Task{
//     id: string;
//     title: string;
//     description: string;
//     status: TaskStatus;
// }
export enum TaskStatus{
    OPEN='OPEN',
    IN_PROGRESS='IN_PROGRESS',
    DONE='DONE',
}




import { Injectable, NotFoundException } from '@nestjs/common';

import { CreateTasksDto } from '../auth/dto/create-tasks.dto.js';
import { UpdateTasksDto } from '../auth/dto/update-tasks.dto.js';

  export interface Tasks {

    id: number;
    title: string;
    description?: string;
    ownerId: number;
    createdAt: Date;
    updatedAt: Date;
}


@Injectable()
export class TasksService {


    private tasks: Tasks[] = [];
    private nextId = 1


    create( createTasksDto: CreateTasksDto, ownerId: number){
        const task: Tasks ={
            ...createTasksDto,
            id: this.nextId++,
            ownerId,          
            createdAt: new Date,
            updatedAt: new Date

        }
        this.tasks.push(task);
        return task;
    };



    findAll(userId: number){

        return this.tasks.filter(task => task.ownerId === userId);
    }



    findOne(id: number, userId: number){

        const task = this.tasks.find(task => task.id === id && task.ownerId === userId);


        if(!task){
            throw new NotFoundException("Task not found");
        }

        return task;
      
    }


    update(id: number, updateTasksDto: UpdateTasksDto,   userId: number){

       const task = this.findOne(id, userId);

       Object.assign(task, updateTasksDto,{
        updatedAt: new Date
       })


       return task;
    }



    remove(id: number, userId: number){

        const task = this.findOne(id, userId);

        this.tasks = this.tasks.filter(task => task.id !== id || task.ownerId !== userId
        );


        return {

            message: "Task deleted successfully"
        }
    }



}


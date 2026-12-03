




import { Controller } from '@nestjs/common';
import { TasksService } from './tasks.service.js'
import { UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guards.js'
import { Get, 
    Post, 
    Patch, Delete, Body, 
    Request, Param, ParseIntPipe, 

} from '@nestjs/common';

import { CreateTasksDto } from '../auth/dto/create-tasks.dto.js';
import { UpdateTasksDto } from '../auth/dto/update-tasks.dto.js';
 
@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TasksController {


    constructor(private readonly tasksService: TasksService) {}


    @Post()
    create(
        @Body() createTasksDto: CreateTasksDto,
        @Request() req: any
    )
    {
        return this.tasksService.create(createTasksDto, req.user.userId)

    }
    


}

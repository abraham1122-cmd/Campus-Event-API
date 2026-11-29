
import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  Query,
  ParseIntPipe,
  Patch,
  Req
  
} from '@nestjs/common';

import { EventsService } from './events.service.js';
import { CreateEventDto } from './dto/create-event.dto.js';
import { EventQueryDto } from './dto/event-query.dto.js';
import { UseGuards } from '@nestjs/common';

import { RolesGuard } from '../roles/roles.guards.js';
import { ApiKeyGuards } from '../api/api-key.guard.js';
import { UseInterceptors } from '@nestjs/common';
import { TimingInterceptor } from '../common/timing/timing.interceptor.js';
import { UpdateEventsDto } from './dto/update-event.dto.js';
import { AuthGuard } from '@nestjs/passport';
import { UpdateSessionDto } from './dto/update-session.dto.js';
import { Role } from '../auth/decorators/roles.decorators.js';
import { Roles } from '../roles/roles.enum.js';




@UseInterceptors(TimingInterceptor)
@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Get()
  findAll(@Query() query: EventQueryDto
          ) {
            
    return this.eventsService.findAll(query);
  }
  
 
  @Get('upcoming')
  findUpcoming() {
    return this.eventsService.findUpcoming();
  }


  // @Get()
  // findAll(@Req() req: Request){
  //   console.log(req["user"])

  //   return this.eventsService.findAll()


  

  // GET /api/events/:id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.eventsService.findOne(id);
  }

  // GET /api/events/:id/sessions
  @Get(':id/sessions')
  findSessions(@Param('id', ParseIntPipe) id: number) {
    return this.eventsService.findSessions(id);
  }


  
  @Patch(":id")
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Role(Roles.ADMIN, Roles.ORGANIZER)
  updateEvent(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateEventsDto: UpdateEventsDto,
    @Req() req: any
  ) {
    return this.eventsService.update(
      id,
      updateEventsDto,
      req.user
    )
  }

  @Patch(":id/session/:sessionId")
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Role(Roles.ADMIN, Roles.ORGANIZER)
  updateSession(
    @Param("id", ParseIntPipe) id: number,
    @Param("session", ParseIntPipe) sessionId: number,
    @Body() updateSessionDto: UpdateSessionDto,
    @Req() req: any
  ){
    return this.eventsService.updateSession(
      id,
      sessionId,
      updateSessionDto,
      req.user
    )
  }
  

  // GET /api/events/:id/sessions/:sessionId
  @Get(':id/sessions/:sessionId')
  findOneSession(
    @Param('id', ParseIntPipe) id: number,
    @Param('sessionId', ParseIntPipe) sessionId: number,
  ) {
    return this.eventsService.findOneSession(id, sessionId);
  }

  
  // @UseGuards(roleGaurds)
  @UseGuards(RolesGuard, ApiKeyGuards)
  @Post()
  create(@Body() dto: CreateEventDto) {
    return this.eventsService.create(dto);
  }

//   @Post()
// create(@Body() dto: CreateEventDto) {
//   console.log("Received event DTO:", dto);
//   console.log("Received eventDate:", dto.eventDate);
//   console.log("eventDate type:", typeof dto.eventDate);

//   return this.eventsService.create(dto);
// }

}
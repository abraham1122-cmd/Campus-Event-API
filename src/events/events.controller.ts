
import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  Query,
  ParseIntPipe,
  UploadedFile,

  Patch,
  Req,
  Delete,
  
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
import { FileInterceptor } from '@nestjs/platform-express';
import { uploadStorage } from '../uploads/uploads.config.js'
import { BadRequestException } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guards.js';
import { Throttle } from '@nestjs/throttler';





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



  @Throttle(
    {
      default: {
        limit: 30,
        ttl: 60000
      }
    }
  )

  @Patch(":id")
  @UseGuards(AuthGuard("jwt"), RolesGuard)
  @Role(Roles.ADMIN, Roles.ORGANIZER)
  updateEvent(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateEventsDto: UpdateEventsDto,
    @Req() req: Request & { user: { userId: number; email: string; roles: Roles }}
  ) {
    return this.eventsService.updateMail(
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
    @Req() req: Request & { user: { id: number; email: string; role: Roles }}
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

  
  // @UseGuards(roleGaurds),

  @Throttle({
    default: {
      limit: 30,
      ttl: 60000,
    }
  })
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


@Throttle(
  {
    default: {
      limit: 30,
      ttl: 60000
    }
  }
)
@Post(':id/poster')
@UseGuards(JwtAuthGuard, RolesGuard)
@Role(Roles.ADMIN, Roles.ORGANIZER)
@UseInterceptors(
  FileInterceptor('file', {
    storage: uploadStorage,

    limits: {
      fileSize: 5 * 1024 * 1024,
      files: 1,
    },

    fileFilter: (req, file, callback) => {
      const allowedTypes = [
        'image/jpeg',
        'image/png',
      ];

      if (!allowedTypes.includes(file.mimetype)) {
        return callback(
          new BadRequestException(
            'Only JPEG and PNG images are allowed',
          ),
          false,
        );
      }

      callback(null, true);
    },
  }),
)


uploadPoster(
  @Param('id', ParseIntPipe) id: number,
  @UploadedFile() file: Express.Multer.File,
  @Req() req: Request & { user: { userId: number; email: string; roles: Roles } },
) {
  if (!file) {
    throw new BadRequestException('Poster file is required');
  }

  return this.eventsService.uploadPoster(
    id,
    file,
    req.user
  );
}

@Throttle({
  default: {
    limit: 30,
    ttl: 60000,
  }
})
@Delete(':id')
@UseGuards(JwtAuthGuard, RolesGuard)
 delete(
  @Param("id", ParseIntPipe) id: number,
  @Req() req: Request & { user: { userId: number; email: string; roles: Roles}}
 ){
  return this.eventsService.deleteEvent(id, req.user)
 }



}


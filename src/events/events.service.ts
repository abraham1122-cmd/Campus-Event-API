
import { Injectable, NotFoundException } from '@nestjs/common';

import type { Event, Session } from './events.type.js';
import type { CreateEventDto } from './dto/create-event.dto.js';
import type { EventQueryDto } from './dto/event-query.dto.js';

import { ForbiddenException } from '@nestjs/common';
import { UpdateEventsDto } from './dto/update-event.dto.js';
import { Roles } from '../roles/roles.enum.js';
import { UpdateSessionDto } from './dto/update-session.dto.js';

import { EventPolicy } from './policies/event.policy.js';
import { unlink } from 'fs/promises';
import { MailService } from '../mail/mail.service.js';
import { UsersService } from '../users/users.service.js';
import { Logger} from '@nestjs/common';



@Injectable()
export class EventsService {

  constructor(private readonly eventPolicy: EventPolicy,
    private readonly mailService: MailService,
    private readonly usersService: UsersService
  ) {}




  private readonly logger = new Logger(EventsService.name);

async updateMail(
  id: number,
  dto: UpdateEventsDto,
  user: { userId: number; email: string; roles: Roles}
) {
  // 1. Find event
  const event = this.events.find(
    (event) => event.id === id,
  );

  if (!event) {
    throw new NotFoundException('Event not found');
  }

  // 2. Check authorization
  if (!this.eventPolicy.canManage(user, event)) {
    throw new NotFoundException('Event not found');
  }

  // 3. Update event first
  Object.assign(event, dto);

  // 4. Notify organizer only when another user updated it
  if (Number(user.userId) !== Number(event.organizerId)) {
    try {
      const organizer = await this.usersService.findById(
        Number(event.organizerId),
      );

      if (organizer?.email) {
        await this.mailService.sendEventUpdated(
          organizer.email,
          event.title,
        );
      }
    } catch (error) {
      this.logger.error(
        'Event updated, but organizer notification failed',
        error instanceof Error ? error.stack : String(error),
      );
    }
  }

  // 5. Return updated event
  return event;
}

  private events: Event[] = [
    {
      id: 1,
      title: 'Technology',
      image: "https://images.unsplash.com/photo-1517457133997-cca417e4a561?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000&h=720",
      description: 'Technology events which every talented guy will participate on freely',
      location: 'Addis Ababa',
      eventDate: "2026-12-15T09:00:00.000Z",
      category: 'community',
      isPublished: false,
      organizerId: 1,

        sessions: [
      {
        id: 3,
        title: "Future of AI",
        eventId: 5,
        startAt: "10:30",
        endAt: "11:30",
        room: "computerroom111"
      },
    
    ],
    },
    {
      id: 2,
      title: 'Science and Technology',
      image: "",
      description: 'Science and Technology events which every talented guy will participate on freely',
      location: 'Mexico',
      eventDate: '2026-12-12',
      category: 'Science and Technology',
      isPublished: true,
        organizerId: 2,
         sessions: [
      {
        id: 1,
        title: "Introduction to Technology",
        eventId: 2,
        startAt: "09:00",
        endAt: "10:00",
        room: "engineering"
      },
      {
        id: 2,
        title: "Future of AI",
        eventId: 3,
        startAt: "10:30",
        endAt: "11:30",
        room: "software111"
      },
    ],
    },
    {
      id: 3,
      title: 'Shopping',
      image: "https://images.unsplash.com/photo-1663162550974-aaf76bcdeedf?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1000&h=720",
      description: '11th Shopping of books',
      location: 'Addis Ababa University',
      eventDate: '2026-11-12',
      category: 'Shopping',
      isPublished: true,
        organizerId: 1,

         sessions: [
      {
        id: 3,
        title: "Future of AI",
        eventId: 5,
        startAt: "10:30",
        endAt: "11:30",
        room: "computerroom111"
      },
    
    ],
    },
    {
      id: 4,
      title: 'Welcoming for new students',
      image: "",
      description: 'Very hot and pleasant welcoming program for fresh students',
      location: 'IBT',
      eventDate: '2026-11-30',
      category: 'community',
      isPublished: false,
        organizerId: 1,

          sessions: [
      {
        id: 3,
        title: "Future of AI",
        eventId: 5,
        startAt: "10:30",
        endAt: "11:30",
        room: "computerroom111"
      },
    
    ],
    },
    {
      id: 5,
      title: '30 years of anniversary',
      image: "",
      description: '30th anniversary of our incredible journey',
      location: 'Addis Ababa Science and Technology',
      eventDate: '2027-10-12',
      category: 'celebration',
      isPublished: true,
        organizerId: 102,

          sessions: [
      {
        id: 3,
        title: "Future of AI",
        eventId: 5,
        startAt: "10:30",
        endAt: "11:30",
        room: "computerroom111"
      },
    
    ],
    },
  ];

  private sessions: Session[] = [
    {
      id: 1,
      eventId: 1,
      title: 'Technology keynote',
      startAt: '2026-12-10T09:00:00',
      endAt: '2026-12-10T12:00:00',
      room: '00 hall',
    },
    {
      id: 2,
      eventId: 1,
      title: 'Event keynote',
      startAt: '2026-12-21T09:00:00',
      endAt: '2026-12-21T12:00:00',
      room: '003 hall',
    },
    {
      id: 3,
      eventId: 2,
      title: 'Welcoming keynote',
      startAt: '2026-11-20T09:00:00',
      endAt: '2026-11-20T12:00:00',
      room: '005 hall',
    },
    {
      id: 4,
      eventId: 2,
      title: 'Science and technology keynote',
      startAt: '2027-01-10T09:00:00',
      endAt: '2027-01-10T12:00:00',
      room: 'Science hall',
    },
  ];

  
  findAll(query: EventQueryDto): {

    items: Event[],
    total: number,
    page: number,
    limit: number,
    totalPage: number

  } { 

    const {
    
      category,
      location,
      isPublished,
      sortBy,
      order = 'asc',
      page = 1,
      limit = 5,
    } = query;

    
    const filteredEvents = this.events.filter((event) => {
      const matchesCategory =
        !category ||
        event.category.toLowerCase().includes(category.toLowerCase());

      const matchesLocation =
        !location ||
        event.location.toLowerCase().includes(location.toLowerCase());

      const matchesPublished =
        isPublished === undefined ||
        event.isPublished === isPublished;

      return (
        matchesCategory &&
        matchesLocation &&
        matchesPublished
      );
    });

 
    const sortedEvents = [...filteredEvents];

    if (sortBy) {
      sortedEvents.sort((a, b) => {
        const comparison =
          sortBy === 'title'
            ? a.title.localeCompare(b.title)
            : a.eventDate.localeCompare(b.eventDate);

        return order === 'desc' ? -comparison : comparison;
      });
    }

   
    const offset = (page - 1) * limit;
    const start = offset;
    const end = start + limit;

    const items = sortedEvents.slice(start, end);

   
    return {
      items,
      total: sortedEvents.length,
      page, 
      limit, 
      totalPage: (sortedEvents.length / limit)

    }
  }

  findUpcoming(): Event[] {
    const today = new Date();
    const todayString = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, '0'),
      String(today.getDate()).padStart(2, '0'),
    ].join('-');

    return this.events.filter(
      (event) => event.eventDate >= todayString,
    );
  }

  findOne(id: number): Event {
    const event = this.events.find((event) => event.id === id);

    if (!event) {
      throw new NotFoundException(`Event ${id} not found`);
    }

    return event;
  }

  findSessions(eventId: number): Session[] {
    this.findOne(eventId);

    return this.sessions.filter(
      (session) => session.eventId === eventId,
    );
  }

  findOneSession(eventId: number, sessionId: number): Session {
    this.findOne(eventId);

    const session = this.sessions.find(
      (session) =>
        session.id === sessionId && session.eventId === eventId,
    );

    if (!session) {
      throw new NotFoundException(
        `Session ${sessionId} not found for event ${eventId}`,
      );
    }

    return session;
  }

  create(dto: CreateEventDto) {
  const newId =
    this.events.length > 0
      ? Math.max(...this.events.map((event) => event.id)) + 1
      : 1;

  const newEvent = {
    ...dto,
    id: newId,
    title: dto.title,
    posterUrl: dto.posterUrl,
    image: dto.image,
    description: dto.description,
    eventDate: dto.eventDate,
    category: dto.category,
    location: dto.location,
    isPublished: dto.isPublished,
    organizerId: dto.organizerId,
    sessions: dto.sessions

  };

  this.events.push(newEvent);

  return newEvent;
}




update(id: number, updateEventsDto: UpdateEventsDto, user: any){

  const event = this.events.find((event) => event.id === id );

  if(!event || !this.eventPolicy.canManage(user, event)){
    throw new NotFoundException("Event not found");
  }


  if(!this.eventPolicy.canUpdate(user, event)){
    throw new ForbiddenException("You are not allowed to update this event");
  }




  if(
    user.role !== "admin" &&
    Number(event.organizerId) !== Number(user.userId)
  ){
    throw new ForbiddenException("This is forbidden for unauthorized user")
  }

Object.assign(event, updateEventsDto);
return event;

}



updateSession(id: number, sessionId: number, updateSessionDto: UpdateSessionDto, user: any){

  const event = this.events.find((event) => event.id === id);

  if(!event){
    throw new NotFoundException("event nof found");

  }


   if (
    user.role !== Roles.ADMIN &&
    (user.role ! == Roles.ORGANIZER) ||
    user.organizerId !== user.userId

   ){
    throw new ForbiddenException("you are not allowed to this function")
   }

   const session = event.sessions.find((session)=> 

    session.id === sessionId
  
  )

  if (!session){
    throw new NotFoundException("Session not found");
  }


  if(!this.eventPolicy.canManage(user, event)){
    return new ForbiddenException("You are not allowed to manage this event!")
  }

  Object.assign(session, updateSessionDto)

  return session;



}


async uploadPoster(
  eventId: number,
  file: Express.Multer.File,
  user: {userId: number; email: string; roles:Roles},
) {
  try {

//     console.log('Upload eventId:', eventId);
// console.log('Available event IDs:', this.events.map(e => e.id));
    // 1. Find event
    const event = this.events.find(
      (event) => event.id === eventId,
    );

    if (!event) {
      throw new NotFoundException('Event not found');
    }

    // 2. Check authorization


    console.log('User role:', user);
console.log('Event organizer ID:', event.organizerId);
console.log('Can manage:', this.eventPolicy.canManage(user, event));


    if (!this.eventPolicy.canManage(user, event)){
      throw new NotFoundException('Event not found');
    }

    // 3. Save generated filename
    event.posterUrl = file.filename;

    // 4. Return required response
    return {
      eventId: event.id,
      posterUrl: event.posterUrl,
    };

  } catch (error) {
    // 5. Delete uploaded file if operation fails
    await unlink(file.path).catch(() => undefined);

    throw error;
  }
}

 

async deleteEvent(id: number, user: { userId: number; email: string; roles: Roles}) {
  const event = this.events.find((event) => event.id === id);

  if (!event) {
    throw new NotFoundException('Event not found');
  }

  if (!this.eventPolicy.canManage(user, event)) {
    throw new NotFoundException('Event not found');
  }

  this.events = this.events.filter((event) => event.id !== id);

  return {
    message: 'Event deleted successfully',
    eventId: id,
  };
}








}

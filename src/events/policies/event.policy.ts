
import { Injectable } from '@nestjs/common';
import { Roles } from '../../roles/roles.enum.js';
import type { Event } from '../events.type.js';

@Injectable()
export class EventPolicy {

  // ADMIN and ORGANIZER can create events.
  canCreate(user: any): boolean {
    return (
      user.roles === Roles.ADMIN ||
      user.roles === Roles.ORGANIZER
    );
  }

  
  canUpdate(user: any, event: Event): boolean {
    return this.canManage(user, event);
  }


  canDelete(user: any, event: Event): boolean {
    return this.canManage(user, event);
  }


  canPublish(user: any, event: Event): boolean {
    return this.canManage(user, event);
  }


  canView(user: any, event: Event): boolean {
    if (event.isPublished) {
      return true;
    }

    if (!user) {
      return false;
    }

    return this.canManage(user, event);
  }

 
  canManage(user: any, event: Event): boolean {
    if (!user) {
      return false;
    }

    if (user.role === "admin") {
      return true;
    }

    if (
      user.role === "organizer" &&
      Number(user.userId) === Number(event.organizerId)
    ) {
      return true;
    }

    return false;
  }
}

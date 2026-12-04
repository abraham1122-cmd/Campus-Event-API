

import { Injectable } from "@nestjs/common"


@Injectable()

export class EventPolicy {
    canCreate(user: any): boolean{
        return ['ADMIN', 'ORGANIZER'].includes(user.role);
    }


    canUpdate(user: any, event: any): boolean{

        if(user.role === 'ADMIN') return true;

        if(user.role === 'ORGANIZER' && event.organizerId === user.id) return true;

        return false;
         
    }

    canDelete(user: any, event: any): boolean{
        if(user.role === 
            'ADMIN') return true;
        
            if(user.role === 'ORGANIZER' && event.organizerId === user.id) return true;

            return false;
    }

    canPublish(user: any, event: any): boolean{

        if(user.role === 'ADMIN') return true;

        if(user.role === 'ORGANIZER' && event.organizerId === user.id) return true;

        return false;
    }
   
    canView(user: any, event:any): boolean{

        if(event.isPublished) return true;

        if(!user) return false;


        return(user.role === 'ADMIN' || user.role === 'ORGANIZER'
             && event.organizerId === user.id)
            
     
    }

    canManage(user: any, event: any): boolean{
        if(user.role === 'ADMIN') return true;

        if(user.role === 'ORGANIZER'
            && event.organizerId === user.id) return true;
        
            return false;
    }









}


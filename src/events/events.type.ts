

export type Event = {

    id: number;
    posterUrl?: string;
    title: string;
    image: string;
    description: string;
    location: string;
    eventDate: string;
    category: string;
    isPublished: boolean;
    organizerId: string;
    sessions: Session[];
    
}


export type Session = {
 
    id: number;
    title: string;
    eventId: number;
    startAt: string;
    endAt: string;
    room: string;
    

}
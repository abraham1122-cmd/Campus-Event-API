


import { PartialType } from "@nestjs/mapped-types";
import { CreateEventDto } from "./create-event.dto.js";


export class UpdateEventsDto extends PartialType(CreateEventDto) {}
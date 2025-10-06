import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const CreateBookingSchema = z.object({
  userId: z.string().regex(/^\d+$/, 'UserId must be numeric'),
  eventId: z.string().regex(/^\d+$/, 'EventId must be numeric'),
  ticketIds: z
    .array(z.string().regex(/^\d+$/, 'TicketId must be numeric'))
    .nonempty(),
});

export type CreateBookingDto = z.infer<typeof CreateBookingSchema>;
export class CreateBookingDtoClass extends createZodDto(CreateBookingSchema) {}

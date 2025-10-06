import { Module } from '@nestjs/common';
import { BookingService } from './booking.service';
import { BookingController } from './booking.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Booking } from 'src/entities/booking.entity';
import { Ticket } from 'src/entities/ticket.entity';
import { Event } from 'src/entities/event.entity';
import { BookingRepository } from './booking.repository';

@Module({
  controllers: [BookingController],
  providers: [BookingService, BookingRepository],
  imports: [TypeOrmModule.forFeature([Booking, Ticket, Event])],
})
export class BookingModule {}

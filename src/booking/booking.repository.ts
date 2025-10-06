import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource, In } from 'typeorm';
import { Booking } from '../entities/booking.entity';
import { Ticket } from '../entities/ticket.entity';
import { CreateBookingDto } from './booking.dto';
import { BookingStatus } from 'src/common/enums/booking.status';
import { TicketStatus } from 'src/common/enums/ticket.status';

@Injectable()
export class BookingRepository {
  constructor(
    @InjectRepository(Booking)
    private bookingRepo: Repository<Booking>,
    @InjectRepository(Ticket)
    private ticketRepo: Repository<Ticket>,
    private dataSource: DataSource,
  ) {}

  async createBooking(dto: CreateBookingDto) {
    return this.dataSource.transaction(async (manager) => {
      // lock tickets for update
      const tickets = await manager
        .getRepository(Ticket)
        .createQueryBuilder('t')
        .setLock('pessimistic_write')
        .where('t.id IN (:...ids)', { ids: dto.ticketIds })
        .andWhere('t.status = :status', { status: 'AVAILABLE' })
        .getMany();

      if (tickets.length !== dto.ticketIds.length) {
        throw new ConflictException('Some tickets are not available');
      }

      // create booking
      const totalPrice = tickets.reduce((sum, t) => sum + Number(t.price), 0);
      const booking = manager.create(Booking, {
        user: { id: dto.userId.toString() } as any,
        event: { id: dto.eventId.toString() } as any,
        status: BookingStatus.CONFIRMED,
        totalPrice: totalPrice.toString(),
      });

      const savedBooking = (await manager.save(booking)) as Booking;

      // link tickets to booking
      for (const t of tickets) {
        t.booking = savedBooking;
        t.status = TicketStatus.BOOKED;
      }
      await manager.save(tickets);

      return savedBooking;
    });
  }

  async createBookingTest(dto: CreateBookingDto): Promise<Booking> {
    const tickets = await this.ticketRepo.find({
      where: {
        id: In(dto.ticketIds.map(String)),
        status: TicketStatus.AVAILABLE,
      },
    });

    if (tickets.length !== dto.ticketIds.length) {
      throw new ConflictException('Some tickets are not available');
    }

    // create booking
    const totalPrice = tickets.reduce((sum, t) => sum + Number(t.price), 0);
    const booking = this.bookingRepo.create({
      user: { id: dto.userId.toString() } as any,
      event: { id: dto.eventId.toString() } as any,
      status: BookingStatus.CONFIRMED,
      totalPrice: totalPrice.toString(),
    });

    const savedBooking = (await this.bookingRepo.save(booking)) as Booking;

    // link tickets to booking
    for (const t of tickets) {
      t.booking = savedBooking;
      t.status = TicketStatus.BOOKED;
    }
    await this.ticketRepo.save(tickets);

    return savedBooking;
  }

  async findAll() {
    return this.bookingRepo.find({ relations: ['tickets', 'event'] });
  }

  async findOne(id: number) {
    return this.bookingRepo.findOne({
      where: { id: id.toString() },
      relations: ['tickets', 'event'],
    });
  }
}

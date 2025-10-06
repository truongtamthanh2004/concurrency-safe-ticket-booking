import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  Unique,
  JoinColumn,
} from 'typeorm';
import { Event } from './event.entity';
import { Booking } from './booking.entity';
import { TicketStatus } from 'src/common/enums/ticket.status';

@Entity({ name: 'tickets' })
@Unique(['event', 'seatNumber'])
export class Ticket {
  @PrimaryGeneratedColumn('increment', { type: 'bigint' })
  id: string;

  @ManyToOne(() => Event, (event) => event.tickets, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'event_id' })
  event: Event;

  @Column({ name: 'seat_number', length: 20, nullable: true })
  seatNumber?: string;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  price: string;

  @Column({ length: 20, default: TicketStatus.AVAILABLE })
  status: TicketStatus;

  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamp',
    default: () => 'now()',
  })
  createdAt: Date;

  @ManyToOne(() => Booking, (booking) => booking.tickets, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'booking_id' })
  booking: Booking;
}

import { CreateBookingDto } from './booking.dto';
import { Injectable } from '@nestjs/common';
import { BookingRepository } from './booking.repository';

@Injectable()
export class BookingService {
  constructor(private bookingRepo: BookingRepository) {}

  async create(dto: CreateBookingDto) {
    return this.bookingRepo.createBooking(dto);
  }

  async createTest(dto: CreateBookingDto) {
    return this.bookingRepo.createBookingTest(dto);
  }

  async findAll() {
    return this.bookingRepo.findAll();
  }

  async findOne(id: number) {
    return this.bookingRepo.findOne(id);
  }
}

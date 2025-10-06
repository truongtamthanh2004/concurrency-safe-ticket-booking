import { Body, Controller, Get, Param, Post, UsePipes } from '@nestjs/common';
import { BookingService } from './booking.service';
import { CreateBookingDtoClass, CreateBookingSchema } from './booking.dto';
import { ZodValidationPipe } from 'src/common/pipes/zod-validation.pipe';

@Controller('bookings')
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Post()
  @UsePipes(new ZodValidationPipe(CreateBookingSchema))
  async create(@Body() body: CreateBookingDtoClass) {
    return this.bookingService.create(body);
  }

  @Post('test')
  @UsePipes(new ZodValidationPipe(CreateBookingSchema))
  async createTest(@Body() body: CreateBookingDtoClass) {
    return this.bookingService.createTest(body);
  }

  @Get()
  async findAll() {
    return this.bookingService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.bookingService.findOne(Number(id));
  }
}

import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';
import { ZodSchema, ZodError } from 'zod';

@Injectable()
export class ZodValidationPipe implements PipeTransform {
  constructor(private schema: ZodSchema<any>) {}

  transform(value: any) {
    // If body is missing, provide a clearer error message instead of Zod's
    if (value === undefined || value === null) {
      throw new BadRequestException({
        message: 'Validation failed',
        errors: [
          {
            path: [],
            message: 'Request body is required',
          },
        ],
      });
    }

    try {
      return this.schema.parse(value);
    } catch (err) {
      if (err instanceof ZodError) {
        const message = err.issues.map((e) => ({
          path: e.path,
          message: e.message,
        }));
        throw new BadRequestException({
          message: 'Validation failed',
          errors: message,
        });
      }
      throw new BadRequestException('Validation failed');
    }
  }
}

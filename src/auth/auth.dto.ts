import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const CreateUserSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  phone: z.string().optional(),
});

export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export type CreateUserDto = z.infer<typeof CreateUserSchema>;
export class CreateUserDtoClass extends createZodDto(CreateUserSchema) {}

export type LoginDto = z.infer<typeof LoginSchema>;
export class LoginDtoClass extends createZodDto(LoginSchema) {}

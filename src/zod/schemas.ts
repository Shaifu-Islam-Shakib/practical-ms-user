import { z } from 'zod'
import { status } from '../db/schema/index.ts'

function drizzleEnumToZod<T extends readonly [string, ...string[]]>(drizzleEnum: { enumValues: T }) {
  if (drizzleEnum.enumValues.length === 0) {
    throw new Error('Enum values array cannot be empty');
  }
  return z.enum(drizzleEnum.enumValues);
}


export const CreateUserDTOSchema = z.object({
  authUserId: z.string().min(1, 'author id is required'),
  name: z.string().min(1, 'Name is requird'),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  address: z.string().optional(),
  status: drizzleEnumToZod(status).default('approved')

})
export type CreateUserDTO = z.infer<typeof CreateUserDTOSchema>


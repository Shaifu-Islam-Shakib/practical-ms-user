import { pgTable, varchar, serial, uuid, pgEnum, timestamp } from 'drizzle-orm/pg-core';
export const status = pgEnum('user_status', ['active', 'approved', "disable", 'block'])
export const user = pgTable('user', {
  id: uuid('id').primaryKey().defaultRandom(),
  authUserId: varchar('auth_user_id').unique().notNull(),
  name: varchar("name").notNull(),
  email: varchar('email'),
  address: varchar("address"),
  phone: varchar("phone"),
  status: status('status').notNull().default('approved'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
})
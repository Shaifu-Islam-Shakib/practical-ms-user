CREATE TYPE "public"."user_status" AS ENUM('active', 'approved', 'disable', 'block');--> statement-breakpoint
CREATE TABLE "user" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"auth_user_id" varchar NOT NULL,
	"name" varchar NOT NULL,
	"email" varchar,
	"address" varchar,
	"phone" varchar,
	"status" "user_status" DEFAULT 'approved' NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	CONSTRAINT "user_auth_user_id_unique" UNIQUE("auth_user_id")
);

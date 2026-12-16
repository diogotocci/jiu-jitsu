ALTER TABLE "academies" ADD COLUMN "invite_code" text;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "pending_since" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "academies" ADD CONSTRAINT "academies_invite_code_unique" UNIQUE("invite_code");
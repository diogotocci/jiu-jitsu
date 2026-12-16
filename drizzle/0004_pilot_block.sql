CREATE TABLE "student_photos" (
	"student_id" uuid PRIMARY KEY NOT NULL,
	"data_url" text NOT NULL
);
--> statement-breakpoint
ALTER TABLE "class_sessions" ADD COLUMN "location" text;--> statement-breakpoint
ALTER TABLE "class_sessions" ADD COLUMN "instructor_id" uuid;--> statement-breakpoint
ALTER TABLE "class_slots" ADD COLUMN "location" text;--> statement-breakpoint
ALTER TABLE "class_slots" ADD COLUMN "instructor_id" uuid;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "health_plan" text;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "guardian_name" text;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "weight_kg" integer;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "academy_start_date" date;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "bjj_start_date" date;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "previous_academy" text;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "goal" text;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "trainings_per_week" integer;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "injury_paused_since" date;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "injury_resumed_on" date;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "photo_updated_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "student_photos" ADD CONSTRAINT "student_photos_student_id_students_id_fk" FOREIGN KEY ("student_id") REFERENCES "public"."students"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "class_sessions" ADD CONSTRAINT "class_sessions_instructor_id_staff_id_fk" FOREIGN KEY ("instructor_id") REFERENCES "public"."staff"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "class_slots" ADD CONSTRAINT "class_slots_instructor_id_staff_id_fk" FOREIGN KEY ("instructor_id") REFERENCES "public"."staff"("id") ON DELETE set null ON UPDATE no action;
CREATE TABLE "promotions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"student_id" uuid NOT NULL,
	"belt" text NOT NULL,
	"degree" integer NOT NULL,
	"date" date NOT NULL,
	"promoted_by" uuid,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "academies" ADD COLUMN "progress_rules" jsonb DEFAULT '{"classesPerBelt":{"white":80,"blue":200,"purple":200,"brown":200},"kidsClassesPerDegree":15}'::jsonb NOT NULL;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "improvement_notes" text;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "strength_notes" text;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "study_suggestions" text;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "internal_notes" text;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "progress_adjustment" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "students" ADD COLUMN "progress_locked_percent" integer;--> statement-breakpoint
ALTER TABLE "promotions" ADD CONSTRAINT "promotions_student_id_students_id_fk" FOREIGN KEY ("student_id") REFERENCES "public"."students"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "promotions" ADD CONSTRAINT "promotions_promoted_by_staff_id_fk" FOREIGN KEY ("promoted_by") REFERENCES "public"."staff"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "promotions_student_idx" ON "promotions" USING btree ("student_id");
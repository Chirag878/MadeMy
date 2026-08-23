CREATE TYPE "public"."concept_difficulty" AS ENUM('beginner', 'intermediate', 'advanced');--> statement-breakpoint
CREATE TYPE "public"."publication_status" AS ENUM('draft', 'published', 'archived');--> statement-breakpoint
CREATE TABLE "chapters" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"curriculum_id" uuid NOT NULL,
	"title" text NOT NULL,
	"slug" text NOT NULL,
	"display_order" integer NOT NULL,
	"version" integer DEFAULT 1 NOT NULL,
	"status" "publication_status" DEFAULT 'draft' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "chapters_order_nonnegative_check" CHECK ("chapters"."display_order" >= 0),
	CONSTRAINT "chapters_version_positive_check" CHECK ("chapters"."version" > 0)
);
--> statement-breakpoint
CREATE TABLE "concepts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"chapter_id" uuid NOT NULL,
	"title" text NOT NULL,
	"slug" text NOT NULL,
	"description" text,
	"display_order" integer NOT NULL,
	"difficulty" "concept_difficulty" NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "concepts_order_nonnegative_check" CHECK ("concepts"."display_order" >= 0)
);
--> statement-breakpoint
CREATE TABLE "curricula" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"board" text NOT NULL,
	"grade" text NOT NULL,
	"subject" text NOT NULL,
	"version" integer DEFAULT 1 NOT NULL,
	"status" "publication_status" DEFAULT 'draft' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "curricula_version_positive_check" CHECK ("curricula"."version" > 0)
);
--> statement-breakpoint
ALTER TABLE "chapters" ADD CONSTRAINT "chapters_curriculum_id_curricula_id_fk" FOREIGN KEY ("curriculum_id") REFERENCES "public"."curricula"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "concepts" ADD CONSTRAINT "concepts_chapter_id_chapters_id_fk" FOREIGN KEY ("chapter_id") REFERENCES "public"."chapters"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "chapters_curriculum_slug_uidx" ON "chapters" USING btree ("curriculum_id","slug");--> statement-breakpoint
CREATE UNIQUE INDEX "chapters_curriculum_order_uidx" ON "chapters" USING btree ("curriculum_id","display_order");--> statement-breakpoint
CREATE INDEX "chapters_curriculum_status_idx" ON "chapters" USING btree ("curriculum_id","status");--> statement-breakpoint
CREATE UNIQUE INDEX "concepts_chapter_slug_uidx" ON "concepts" USING btree ("chapter_id","slug");--> statement-breakpoint
CREATE UNIQUE INDEX "concepts_chapter_order_uidx" ON "concepts" USING btree ("chapter_id","display_order");--> statement-breakpoint
CREATE INDEX "concepts_chapter_difficulty_idx" ON "concepts" USING btree ("chapter_id","difficulty");--> statement-breakpoint
CREATE UNIQUE INDEX "curricula_board_grade_subject_version_uidx" ON "curricula" USING btree ("board","grade","subject","version");--> statement-breakpoint
CREATE INDEX "curricula_lookup_idx" ON "curricula" USING btree ("board","grade","subject","status");
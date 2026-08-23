ALTER TABLE "chapters" DROP CONSTRAINT "chapters_version_positive_check";--> statement-breakpoint
ALTER TABLE "curricula" DROP CONSTRAINT "curricula_version_positive_check";--> statement-breakpoint
DROP INDEX "curricula_board_grade_subject_version_uidx";--> statement-breakpoint
CREATE UNIQUE INDEX "curricula_board_grade_subject_uidx" ON "curricula" USING btree ("board","grade","subject");--> statement-breakpoint
ALTER TABLE "chapters" DROP COLUMN "version";--> statement-breakpoint
ALTER TABLE "curricula" DROP COLUMN "version";
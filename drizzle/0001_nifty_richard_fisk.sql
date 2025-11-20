CREATE TABLE "plushie_generation" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"original_image_url" text NOT NULL,
	"plushie_image_url" text,
	"status" text DEFAULT 'uploading' NOT NULL,
	"style" text DEFAULT 'cute-anime' NOT NULL,
	"settings" jsonb NOT NULL,
	"metadata" jsonb NOT NULL,
	"file_size" integer NOT NULL,
	"original_file_name" text NOT NULL,
	"dimensions" jsonb NOT NULL,
	"processing_time" integer,
	"generation_id" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"completed_at" timestamp,
	CONSTRAINT "plushie_generation_generation_id_unique" UNIQUE("generation_id")
);
--> statement-breakpoint
ALTER TABLE "plushie_generation" ADD CONSTRAINT "plushie_generation_user_id_user_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "plushie_generation_user_id_idx" ON "plushie_generation" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "plushie_generation_status_idx" ON "plushie_generation" USING btree ("status");--> statement-breakpoint
CREATE INDEX "plushie_generation_created_at_idx" ON "plushie_generation" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "plushie_generation_generation_id_idx" ON "plushie_generation" USING btree ("generation_id");
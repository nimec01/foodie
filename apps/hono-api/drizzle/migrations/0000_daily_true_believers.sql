CREATE TABLE IF NOT EXISTS `dishVariant` (
	`id` text PRIMARY KEY DEFAULT (uuid()) NOT NULL,
	`dishId` text NOT NULL,
	`name` text NOT NULL,
	`description` text,
	FOREIGN KEY (`dishId`) REFERENCES `dish`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `dish` (
	`id` text PRIMARY KEY DEFAULT (uuid()) NOT NULL,
	`name` text NOT NULL,
	`description` text,
	`type` text DEFAULT 'lunch' NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS `serveEvents` (
	`id` text PRIMARY KEY DEFAULT (uuid()) NOT NULL,
	`dishVariantId` text NOT NULL,
	`servedAt` text NOT NULL,
	FOREIGN KEY (`dishVariantId`) REFERENCES `dishVariant`(`id`) ON UPDATE no action ON DELETE no action
);

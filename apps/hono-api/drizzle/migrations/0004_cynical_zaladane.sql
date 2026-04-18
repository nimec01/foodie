CREATE TABLE `dishVariantTag` (
	`dishVariantId` text NOT NULL,
	`tagId` text NOT NULL,
	PRIMARY KEY(`dishVariantId`, `tagId`),
	FOREIGN KEY (`dishVariantId`) REFERENCES `dishVariant`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`tagId`) REFERENCES `tag`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `tag` (
	`id` text PRIMARY KEY DEFAULT (uuid()) NOT NULL,
	`name` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `tag_name_unique` ON `tag` (`name`);
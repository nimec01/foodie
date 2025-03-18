PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_serveEvents` (
	`id` text PRIMARY KEY DEFAULT (uuid()) NOT NULL,
	`dishVariantId` text NOT NULL,
	`servedAt` text NOT NULL,
	FOREIGN KEY (`dishVariantId`) REFERENCES `dishVariant`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
INSERT INTO `__new_serveEvents`("id", "dishVariantId", "servedAt") SELECT "id", "dishVariantId", "servedAt" FROM `serveEvents`;--> statement-breakpoint
DROP TABLE `serveEvents`;--> statement-breakpoint
ALTER TABLE `__new_serveEvents` RENAME TO `serveEvents`;--> statement-breakpoint
PRAGMA foreign_keys=ON;
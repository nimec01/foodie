-- Rename isRecommended to isAvailableForRecommendations
-- SQLite doesn't support column rename directly, so we need to recreate the table
PRAGMA foreign_keys=OFF;

-- Create new table with the correct column name
CREATE TABLE `__new_dishVariant` (
	`id` text PRIMARY KEY DEFAULT (uuid()) NOT NULL,
	`dishId` text NOT NULL,
	`name` text NOT NULL,
	`description` text,
	`recipe` text,
	`isAvailableForRecommendations` integer DEFAULT true NOT NULL,
	FOREIGN KEY (`dishId`) REFERENCES `dish`(`id`) ON UPDATE no action ON DELETE cascade
);

-- Copy data from old table to new table
INSERT INTO `__new_dishVariant`("id", "dishId", "name", "description", "recipe", "isAvailableForRecommendations") 
SELECT "id", "dishId", "name", "description", "recipe", "isRecommended" FROM `dishVariant`;

-- Drop old table
DROP TABLE `dishVariant`;

-- Rename new table to original name
ALTER TABLE `__new_dishVariant` RENAME TO `dishVariant`;

PRAGMA foreign_keys=ON;
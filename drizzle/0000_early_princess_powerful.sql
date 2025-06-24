CREATE TABLE `Beasties` (
	`id` int unsigned AUTO_INCREMENT NOT NULL,
	`youtubeId` varchar(255) NOT NULL,
	`shortName` varchar(255) NOT NULL,
	`fullName` varchar(255) NOT NULL,
	`description` text NOT NULL,
	`createdAt` timestamp DEFAULT (now()),
	`slug` varchar(255) NOT NULL,
	CONSTRAINT `Beasties_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `BeastiesImages` (
	`id` int unsigned AUTO_INCREMENT NOT NULL,
	`beastieId` int unsigned NOT NULL,
	`imageUrl` varchar(255) NOT NULL,
	`type` varchar(20) NOT NULL DEFAULT 'landscape',
	`primaryImage` int unsigned DEFAULT 0,
	CONSTRAINT `BeastiesImages_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `BeastiesImages` ADD CONSTRAINT `BeastiesImages_beastieId_Beasties_id_fk` FOREIGN KEY (`beastieId`) REFERENCES `Beasties`(`id`) ON DELETE cascade ON UPDATE cascade;
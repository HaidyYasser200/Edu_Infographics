CREATE TABLE `emotionData` (
	`id` int AUTO_INCREMENT NOT NULL,
	`studentId` int NOT NULL,
	`stageId` int NOT NULL,
	`emotion` enum('happy','neutral','bored','angry','confused') NOT NULL,
	`confidence` decimal(3,2) DEFAULT '0',
	`capturedAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `emotionData_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `gameAttempts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`studentId` int NOT NULL,
	`stageId` int NOT NULL,
	`attemptNumber` int NOT NULL,
	`score` decimal(5,2) DEFAULT '0',
	`passed` boolean NOT NULL DEFAULT false,
	`responseData` text,
	`startedAt` timestamp NOT NULL DEFAULT (now()),
	`completedAt` timestamp,
	CONSTRAINT `gameAttempts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `stageProgress` (
	`id` int AUTO_INCREMENT NOT NULL,
	`studentId` int NOT NULL,
	`stageId` int NOT NULL,
	`completed` boolean NOT NULL DEFAULT false,
	`score` decimal(5,2) DEFAULT '0',
	`attempts` int DEFAULT 0,
	`completedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `stageProgress_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `stages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`stageNumber` int NOT NULL,
	`arabicTitle` text NOT NULL,
	`arabicDescription` text,
	`gameType` enum('matching','fillBlank','multipleChoice','dragDrop') NOT NULL,
	`lessonContent` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `stages_id` PRIMARY KEY(`id`),
	CONSTRAINT `stages_stageNumber_unique` UNIQUE(`stageNumber`)
);
--> statement-breakpoint
CREATE TABLE `studentProfiles` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`arabicName` text,
	`currentStage` int NOT NULL DEFAULT 1,
	`totalScore` decimal(5,2) DEFAULT '0',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `studentProfiles_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `teacherAlerts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`teacherId` int NOT NULL,
	`studentId` int NOT NULL,
	`alertType` enum('stageComplete','negativeEmotion','milestone','feedback') NOT NULL,
	`message` text,
	`emailSent` boolean DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `teacherAlerts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` MODIFY COLUMN `role` enum('user','admin','teacher') NOT NULL DEFAULT 'user';
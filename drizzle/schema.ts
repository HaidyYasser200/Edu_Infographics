import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, decimal, boolean } from "drizzle-orm/mysql-core";
import { relations } from "drizzle-orm";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin", "teacher"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Student profiles table
export const studentProfiles = mysqlTable("studentProfiles", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  arabicName: text("arabicName"),
  currentStage: int("currentStage").default(1).notNull(),
  totalScore: decimal("totalScore", { precision: 5, scale: 2 }).default("0"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type StudentProfile = typeof studentProfiles.$inferSelect;
export type InsertStudentProfile = typeof studentProfiles.$inferInsert;

// Stages/Lessons table
export const stages = mysqlTable("stages", {
  id: int("id").autoincrement().primaryKey(),
  stageNumber: int("stageNumber").notNull().unique(),
  arabicTitle: text("arabicTitle").notNull(),
  arabicDescription: text("arabicDescription"),
  gameType: mysqlEnum("gameType", ["matching", "fillBlank", "multipleChoice", "dragDrop"]).notNull(),
  lessonContent: text("lessonContent"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Stage = typeof stages.$inferSelect;
export type InsertStage = typeof stages.$inferInsert;

// Student progress/completion table
export const stageProgress = mysqlTable("stageProgress", {
  id: int("id").autoincrement().primaryKey(),
  studentId: int("studentId").notNull(),
  stageId: int("stageId").notNull(),
  completed: boolean("completed").default(false).notNull(),
  score: decimal("score", { precision: 5, scale: 2 }).default("0"),
  attempts: int("attempts").default(0),
  completedAt: timestamp("completedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type StageProgress = typeof stageProgress.$inferSelect;
export type InsertStageProgress = typeof stageProgress.$inferInsert;

// Emotion data table (stores emotion labels only, no images)
export const emotionData = mysqlTable("emotionData", {
  id: int("id").autoincrement().primaryKey(),
  studentId: int("studentId").notNull(),
  studentName: text("studentName"),
  stageId: int("stageId").notNull(),
  emotion: mysqlEnum("emotion", ["happy", "neutral", "bored", "angry", "confused"]).notNull(),
  confidence: decimal("confidence", { precision: 3, scale: 2 }).default("0"),
  capturedAt: timestamp("capturedAt").defaultNow().notNull(),
});

export type EmotionData = typeof emotionData.$inferSelect;
export type InsertEmotionData = typeof emotionData.$inferInsert;

// Game attempts/assessments table
export const gameAttempts = mysqlTable("gameAttempts", {
  id: int("id").autoincrement().primaryKey(),
  studentId: int("studentId").notNull(),
  stageId: int("stageId").notNull(),
  attemptNumber: int("attemptNumber").notNull(),
  score: decimal("score", { precision: 5, scale: 2 }).default("0"),
  passed: boolean("passed").default(false).notNull(),
  responseData: text("responseData"),
  startedAt: timestamp("startedAt").defaultNow().notNull(),
  completedAt: timestamp("completedAt"),
});

export type GameAttempt = typeof gameAttempts.$inferSelect;
export type InsertGameAttempt = typeof gameAttempts.$inferInsert;

// Teacher alerts log table
export const teacherAlerts = mysqlTable("teacherAlerts", {
  id: int("id").autoincrement().primaryKey(),
  teacherId: int("teacherId").notNull(),
  studentId: int("studentId").notNull(),
  alertType: mysqlEnum("alertType", ["stageComplete", "negativeEmotion", "milestone", "feedback"]).notNull(),
  message: text("message"),
  emailSent: boolean("emailSent").default(false),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type TeacherAlert = typeof teacherAlerts.$inferSelect;
export type InsertTeacherAlert = typeof teacherAlerts.$inferInsert;
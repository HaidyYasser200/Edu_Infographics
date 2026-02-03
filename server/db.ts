import { eq, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, studentProfiles, stageProgress, emotionData, gameAttempts, teacherAlerts } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Student profile queries
export async function getOrCreateStudentProfile(userId: number, arabicName?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const existing = await db.select().from(studentProfiles).where(eq(studentProfiles.userId, userId)).limit(1);
  
  if (existing.length > 0) {
    return existing[0];
  }

  // Create new student profile
  const result = await db.insert(studentProfiles).values({
    userId,
    arabicName: arabicName || "طالب",
    currentStage: 1,
  });

  return db.select().from(studentProfiles).where(eq(studentProfiles.userId, userId)).limit(1).then(r => r[0]);
}

export async function getStudentProgress(studentId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.select().from(stageProgress).where(eq(stageProgress.studentId, studentId));
}

export async function getStageProgress(studentId: number, stageId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.select().from(stageProgress)
    .where(and(eq(stageProgress.studentId, studentId), eq(stageProgress.stageId, stageId)))
    .limit(1);
  
  return result[0] || null;
}

export async function updateStageProgress(studentId: number, stageId: number, score: number, completed: boolean) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const existing = await getStageProgress(studentId, stageId);
  
  if (existing) {
    return db.update(stageProgress)
      .set({
        score: score.toString(),
        completed,
        attempts: (existing.attempts || 0) + 1,
        completedAt: completed ? new Date() : null,
        updatedAt: new Date(),
      })
      .where(eq(stageProgress.id, existing.id));
  } else {
    return db.insert(stageProgress).values({
      studentId,
      stageId,
      score: score.toString(),
      completed,
      attempts: 1,
      completedAt: completed ? new Date() : null,
    });
  }
}

export async function recordEmotion(studentId: number, stageId: number, emotion: string, confidence: number, studentName?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.insert(emotionData).values({
    studentId,
    stageId,
    studentName: studentName || null,
    emotion: emotion as any,
    confidence: confidence.toString(),
  });
}

export async function getEmotionData(studentId: number, stageId?: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  if (stageId) {
    return db.select().from(emotionData)
      .where(and(eq(emotionData.studentId, studentId), eq(emotionData.stageId, stageId)));
  }
  
  return db.select().from(emotionData).where(eq(emotionData.studentId, studentId));
}

export async function recordGameAttempt(studentId: number, stageId: number, score: number, passed: boolean, responseData?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  // Get current attempt number
  const attempts = await db.select().from(gameAttempts)
    .where(and(eq(gameAttempts.studentId, studentId), eq(gameAttempts.stageId, stageId)));
  
  const attemptNumber = attempts.length + 1;
  
  return db.insert(gameAttempts).values({
    studentId,
    stageId,
    attemptNumber,
    score: score.toString(),
    passed,
    responseData,
    completedAt: new Date(),
  });
}

export async function getGameAttempts(studentId: number, stageId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.select().from(gameAttempts)
    .where(and(eq(gameAttempts.studentId, studentId), eq(gameAttempts.stageId, stageId)));
}

export async function createTeacherAlert(teacherId: number, studentId: number, alertType: string, message: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  return db.insert(teacherAlerts).values({
    teacherId,
    studentId,
    alertType: alertType as any,
    message,
    emailSent: false,
  });
}



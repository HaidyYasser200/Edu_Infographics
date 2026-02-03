import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import {
  getOrCreateStudentProfile,
  getStudentProgress,
  updateStageProgress,
  recordEmotion,
  getEmotionData,
  recordGameAttempt,
  getGameAttempts,
} from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  student: router({
    getProfile: protectedProcedure.query(async ({ ctx }) => {
      return getOrCreateStudentProfile(ctx.user.id, ctx.user.name || undefined);
    }),

    getProgress: protectedProcedure.query(async ({ ctx }) => {
      const profile = await getOrCreateStudentProfile(ctx.user.id);
      if (!profile) return [];
      return getStudentProgress(profile.id);
    }),

    updateProgress: protectedProcedure
      .input(
        z.object({
          stageId: z.number(),
          score: z.number(),
          completed: z.boolean(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const profile = await getOrCreateStudentProfile(ctx.user.id);
        if (!profile) throw new Error("Student profile not found");
        return updateStageProgress(profile.id, input.stageId, input.score, input.completed);
      }),
  }),

  emotion: router({
    record: protectedProcedure
      .input(
        z.object({
          stageId: z.number(),
          emotion: z.enum(["happy", "neutral", "bored", "angry", "confused"]),
          confidence: z.number().min(0).max(1),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const profile = await getOrCreateStudentProfile(ctx.user.id);
        if (!profile) throw new Error("Student profile not found");
        return recordEmotion(profile.id, input.stageId, input.emotion, input.confidence, profile.arabicName || ctx.user.name || undefined);
      }),

    getHistory: protectedProcedure
      .input(z.object({ stageId: z.number().optional() }).optional())
      .query(async ({ ctx, input }) => {
        const profile = await getOrCreateStudentProfile(ctx.user.id);
        if (!profile) return [];
        return getEmotionData(profile.id, input?.stageId);
      }),
  }),

  game: router({
    recordAttempt: protectedProcedure
      .input(
        z.object({
          stageId: z.number(),
          score: z.number(),
          passed: z.boolean(),
          responseData: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const profile = await getOrCreateStudentProfile(ctx.user.id);
        if (!profile) throw new Error("Student profile not found");
        return recordGameAttempt(profile.id, input.stageId, input.score, input.passed, input.responseData);
      }),

    getAttempts: protectedProcedure
      .input(z.object({ stageId: z.number() }))
      .query(async ({ ctx, input }) => {
        const profile = await getOrCreateStudentProfile(ctx.user.id);
        if (!profile) return [];
        return getGameAttempts(profile.id, input.stageId);
      }),
  }),
});

export type AppRouter = typeof appRouter;

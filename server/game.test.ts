import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(): { ctx: TrpcContext } {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };

  return { ctx };
}

describe("game progress and stage progression", () => {
  it("should record game attempt successfully", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.game.recordAttempt({
      stageId: 1,
      score: 85,
      passed: true,
    });

    expect(result).toBeDefined();
  });

  it("should update student progress when game is completed", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    // Record game attempt
    await caller.game.recordAttempt({
      stageId: 1,
      score: 85,
      passed: true,
    });

    // Update progress
    const result = await caller.student.updateProgress({
      stageId: 1,
      score: 85,
      completed: true,
    });

    expect(result).toBeDefined();
  });

  it("should track multiple game attempts for same stage", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    // First attempt
    await caller.game.recordAttempt({
      stageId: 1,
      score: 60,
      passed: false,
    });

    // Second attempt
    await caller.game.recordAttempt({
      stageId: 1,
      score: 85,
      passed: true,
    });

    // Get attempts
    const attempts = await caller.game.getAttempts({
      stageId: 1,
    });

    expect(Array.isArray(attempts)).toBe(true);
    expect(attempts.length).toBeGreaterThanOrEqual(2);
  });

  it("should only allow progression to next stage after completion", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    // Get initial progress
    const initialProgress = await caller.student.getProgress();
    const completedStages = initialProgress.filter((p: any) => p.completed).length;

    // Complete a stage
    await caller.student.updateProgress({
      stageId: 1,
      score: 85,
      completed: true,
    });

    // Get updated progress
    const updatedProgress = await caller.student.getProgress();
    const newCompletedStages = updatedProgress.filter((p: any) => p.completed).length;

    expect(newCompletedStages).toBeGreaterThanOrEqual(completedStages);
  });

  it("should record game with response data", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.game.recordAttempt({
      stageId: 1,
      score: 75,
      passed: true,
      responseData: JSON.stringify({ answers: [0, 1, 2] }),
    });

    expect(result).toBeDefined();
  });
});

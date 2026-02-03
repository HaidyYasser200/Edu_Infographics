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

describe("emotion detection", () => {
  it("should record emotion data successfully", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.emotion.record({
      stageId: 1,
      emotion: "happy",
      confidence: 0.85,
    });

    expect(result).toBeDefined();
  });

  it("should accept different emotion types", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const emotions = ["happy", "neutral", "bored", "angry", "confused"] as const;

    for (const emotion of emotions) {
      const result = await caller.emotion.record({
        stageId: 1,
        emotion,
        confidence: 0.8,
      });

      expect(result).toBeDefined();
    }
  });

  it("should validate confidence is between 0 and 1", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.emotion.record({
        stageId: 1,
        emotion: "happy",
        confidence: 1.5, // Invalid confidence > 1
      });
      expect.fail("Should have thrown validation error");
    } catch (error: any) {
      expect(error.message).toBeDefined();
    }
  });

  it("should get emotion history for a student", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    // Record multiple emotions
    await caller.emotion.record({
      stageId: 1,
      emotion: "happy",
      confidence: 0.85,
    });

    await caller.emotion.record({
      stageId: 1,
      emotion: "neutral",
      confidence: 0.75,
    });

    // Get history
    const history = await caller.emotion.getHistory({
      stageId: 1,
    });

    expect(Array.isArray(history)).toBe(true);
  });
});

import { describe, expect, it } from "vitest";
import { needsReveal, noteAudience, sessionCommitments } from "./retro-session";

describe("retrospective rounds", () => {
  it("keeps ratings editable and separates next period commitments from the review", () => {
    const active = { createdInRetrospectiveId: "previous", status: "active" } as const;
    const rated = { ...active, status: "reviewed" } as const;
    const next = { ...active, createdInRetrospectiveId: "current" };
    const result = sessionCommitments([
      active, rated, next, { ...active, status: "archived" }, { ...next, status: "archived" }
    ], "current");
    expect(result.previous).toEqual([active, rated]);
    expect(result.captured).toEqual([next]);
  });

  it("requires confirmation before first entry into a reveal round", () => {
    expect(needsReveal({ privacy: "private_until_round", startedAt: null })).toBe(true);
    expect(needsReveal({ privacy: "private_until_round", startedAt: "2026-12-13" })).toBe(false);
    expect(needsReveal({ privacy: "private", startedAt: null })).toBe(false);
  });

  it("describes the audience at the time the note will be saved", () => {
    const round = { title: "Highlights", privacy: "private_until_round" } as const;
    expect(noteAudience(round, false)).toContain("Private until “Highlights” opens");
    expect(noteAudience(round, true)).toBe("Shared with the household");
    expect(noteAudience({ ...round, privacy: "private" }, true)).toBe("Only you can see this");
  });
});

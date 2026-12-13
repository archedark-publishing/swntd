import type { Commitment, RetrospectiveRound } from "./api";

export function needsReveal(round: Pick<RetrospectiveRound, "privacy" | "startedAt">) {
  return round.privacy === "private_until_round" && !round.startedAt;
}

export function noteAudience(
  round: Pick<RetrospectiveRound, "privacy" | "title">,
  inSession: boolean
) {
  if (round.privacy === "private") return "Only you can see this";
  if (round.privacy === "private_until_round" && !inSession) {
    return `Private until “${round.title}” opens, then shared with the household`;
  }
  return "Shared with the household";
}

// Saving a rating changes the status to reviewed. Keep those rows available for corrections.
export function sessionCommitments<T extends Pick<Commitment, "status" | "createdInRetrospectiveId">>(
  commitments: T[],
  sessionId: string
) {
  return {
    previous: commitments.filter((item) =>
      item.createdInRetrospectiveId !== sessionId && item.status !== "archived"
    ),
    captured: commitments.filter((item) =>
      item.createdInRetrospectiveId === sessionId && item.status === "active"
    )
  };
}

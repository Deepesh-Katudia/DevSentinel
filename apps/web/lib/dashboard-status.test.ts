import { describe, expect, test } from "vitest";
import { getDashboardStatus } from "./dashboard-status";

describe("getDashboardStatus", () => {
  test("says it is checking while data loads", () => {
    expect(getDashboardStatus({ isLoading: true, activeIncidents: 0, prsReviewed: 0 })).toEqual({
      tone: "loading",
      message: "Checking your pull requests and incidents…",
    });
  });

  test("puts active incidents first", () => {
    expect(getDashboardStatus({ isLoading: false, activeIncidents: 2, prsReviewed: 5 })).toEqual({
      tone: "alert",
      message: "2 live incidents need your team right now.",
    });
  });

  test("uses the singular for one incident", () => {
    expect(getDashboardStatus({ isLoading: false, activeIncidents: 1, prsReviewed: 0 }).message).toBe(
      "1 live incident needs your team right now."
    );
  });

  test("reports reviewed pull requests when nothing is on fire", () => {
    expect(getDashboardStatus({ isLoading: false, activeIncidents: 0, prsReviewed: 1 })).toEqual({
      tone: "calm",
      message: "No live incidents. 1 pull request reviewed so far.",
    });
  });

  test("points to the next step when there is no data yet", () => {
    expect(getDashboardStatus({ isLoading: false, activeIncidents: 0, prsReviewed: 0 }).message).toBe(
      "No live incidents. Open a pull request and its review will land here."
    );
  });
});

export type DashboardTone = "loading" | "alert" | "calm";

interface DashboardStatusInput {
  isLoading: boolean;
  activeIncidents: number;
  prsReviewed: number;
}

interface DashboardStatus {
  tone: DashboardTone;
  message: string;
}

/** The one-line summary under the dashboard headline. */
export function getDashboardStatus({
  isLoading,
  activeIncidents,
  prsReviewed,
}: DashboardStatusInput): DashboardStatus {
  if (isLoading) {
    return { tone: "loading", message: "Checking your pull requests and incidents…" };
  }
  if (activeIncidents > 0) {
    const subject = activeIncidents === 1 ? "incident needs" : "incidents need";
    return { tone: "alert", message: `${activeIncidents} live ${subject} your team right now.` };
  }
  if (prsReviewed > 0) {
    const noun = prsReviewed === 1 ? "pull request" : "pull requests";
    return { tone: "calm", message: `No live incidents. ${prsReviewed} ${noun} reviewed so far.` };
  }
  return {
    tone: "calm",
    message: "No live incidents. Open a pull request and its review will land here.",
  };
}

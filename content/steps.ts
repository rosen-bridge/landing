export const steps = [
  {
    actor: "Watchers",
    title: "Observe and report",
    summary: "Each Watcher observes transfer requests individually and reports them on Ergo.",
    detail: "A Watcher cannot mimic another Watcher's behaviour, which prevents faults from cascading.",
  },
  {
    actor: "Watchers",
    title: "Aggregate reports",
    summary: "A final report is created once enough distinct reports are available.",
    detail: "A small set of faulty or malicious Watchers cannot generate a final report on their own.",
  },
  {
    actor: "Guards",
    title: "Verify the event",
    summary: "Every Guard verifies the reported event on the origin chain before processing it.",
    detail: "Guards do not rely on each other's verification, and they wait for enough confirmations before acting.",
  },
  {
    actor: "Guards",
    title: "Reach consensus",
    summary: "Guards agree on one exact payment transaction.",
    detail: "Agreeing on a unique transaction prevents deadlocks.",
  },
  {
    actor: "Guards",
    title: "Multiparty signature",
    summary: "A quorum of Guards signs the agreed transaction.",
    detail: "One or a few potentially malicious Guards cannot create arbitrary transactions.",
  },
  {
    actor: "Guards",
    title: "Pay and audit",
    summary: "The signed payment is submitted on the target chain.",
    detail: "All events and payments are audited by every Guard to prevent double payment.",
  },
];

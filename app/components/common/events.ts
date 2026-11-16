// Page-wide events between components that do not share state.

// Sent on window by a section that pins itself to the screen (the regional map stage):
// `detail: true` while it is stuck, `false` once it lets go. The Header hides meanwhile.
export const STAGE_PINNED_EVENT = "stage:pinned";

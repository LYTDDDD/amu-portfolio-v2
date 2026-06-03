export type ContentKind = "work" | "exploration" | "note";

export type InventoryStatus = "candidate" | "needs-info" | "ready";

export interface ContentInventoryItem {
  id: string;
  kind: ContentKind;
  title: string;
  summary: string;
  sourceNote: string;
  status: InventoryStatus;
  isPubliclyUsable: boolean;
}

export const contentInventory: ContentInventoryItem[] = [];

export const CONTENT_KINDS: readonly ContentKind[] = ["work", "exploration", "note"];
export const INVENTORY_STATUSES: readonly InventoryStatus[] = [
  "candidate",
  "needs-info",
  "ready",
];

export const isReady = (item: ContentInventoryItem): boolean => item.status === "ready";
export const isPubliclyUsable = (item: ContentInventoryItem): boolean => item.isPubliclyUsable;

export const isPublishable = (item: ContentInventoryItem): boolean => {
  return (
    item.status === "ready" &&
    item.isPubliclyUsable === true &&
    item.title.trim() !== "" &&
    item.summary.trim() !== "" &&
    item.sourceNote.trim() !== ""
  );
};

export const getPublishableInventory = (): ContentInventoryItem[] =>
  contentInventory.filter(isPublishable);
export const hasPublishableItems = (): boolean => getPublishableInventory().length > 0;

export interface ContentGap {
  kind: ContentKind;
  description: string;
}

export const contentGaps: readonly ContentGap[] = [
  {
    kind: "work",
    description: "Real source materials and content drafts are still needed before publication.",
  },
  {
    kind: "exploration",
    description: "Real source materials and content drafts are still needed before publication.",
  },
  {
    kind: "note",
    description: "Real source materials and content drafts are still needed before publication.",
  },
];

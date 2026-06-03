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

export type AstroCollectionName = "work" | "explorations" | "notes";

export const KIND_TO_COLLECTION: Record<ContentKind, AstroCollectionName> = {
  "work": "work",
  "exploration": "explorations",
  "note": "notes",
};

export interface CollectionCandidate extends ContentInventoryItem {
  collection: AstroCollectionName;
}

export const getCollectionCandidate = (
  item: ContentInventoryItem,
): CollectionCandidate | null => {
  if (!isPublishable(item)) {
    return null;
  }

  return {
    ...item,
    collection: KIND_TO_COLLECTION[item.kind],
  };
};

export const getCollectionCandidates = (): CollectionCandidate[] =>
  contentInventory
    .map(getCollectionCandidate)
    .filter((item): item is CollectionCandidate => item !== null);

export interface InventoryListItem extends ContentInventoryItem {
  collection: AstroCollectionName;
  listPath: string;
  plannedDetailPath: string;
}

export const toInventoryListItem = (
  item: ContentInventoryItem,
): InventoryListItem => {
  const collection = KIND_TO_COLLECTION[item.kind];
  return {
    ...item,
    collection,
    listPath: `/${collection}`,
    plannedDetailPath: `/${collection}/${item.id}`,
  };
};

export const getInventoryListItems = (): InventoryListItem[] =>
  contentInventory.map(toInventoryListItem);

export const getPublishableInventoryListItems = (): InventoryListItem[] =>
  getPublishableInventory().map(toInventoryListItem);


export interface LocalDraft {
  pageId: string;
  title: string;
  content: any;
  updatedAt: string;
  originalUpdatedAt: string;
}

const DRAFT_STORAGE_KEY = "docmost_page_drafts";
const DRAFT_EXPIRY_DAYS = 7;

function getAllDrafts(): Record<string, LocalDraft> {
  try {
    const drafts = localStorage.getItem(DRAFT_STORAGE_KEY);
    return drafts ? JSON.parse(drafts) : {};
  } catch (e) {
    console.error("Failed to parse drafts from localStorage", e);
    return {};
  }
}

function saveAllDrafts(drafts: Record<string, LocalDraft>): void {
  try {
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(drafts));
  } catch (e) {
    console.error("Failed to save drafts to localStorage", e);
  }
}

export function getDraft(pageId: string): LocalDraft | null {
  const drafts = getAllDrafts();
  const draft = drafts[pageId];
  
  if (!draft) return null;
  
  const draftDate = new Date(draft.updatedAt);
  const expiryDate = new Date();
  expiryDate.setDate(expiryDate.getDate() - DRAFT_EXPIRY_DAYS);
  
  if (draftDate < expiryDate) {
    deleteDraft(pageId);
    return null;
  }
  
  return draft;
}

export function saveDraft(
  pageId: string,
  title: string,
  content: any,
  originalUpdatedAt: string
): void {
  const drafts = getAllDrafts();
  
  drafts[pageId] = {
    pageId,
    title,
    content,
    updatedAt: new Date().toISOString(),
    originalUpdatedAt,
  };
  
  saveAllDrafts(drafts);
}

export function deleteDraft(pageId: string): void {
  const drafts = getAllDrafts();
  delete drafts[pageId];
  saveAllDrafts(drafts);
}

export function hasDraft(pageId: string, serverUpdatedAt: string): boolean {
  const draft = getDraft(pageId);
  if (!draft) return false;
  
  const draftDate = new Date(draft.updatedAt);
  const serverDate = new Date(serverUpdatedAt);
  
  return draftDate > serverDate;
}

export function clearExpiredDrafts(): void {
  const drafts = getAllDrafts();
  const now = new Date();
  const expiryDate = new Date();
  expiryDate.setDate(now.getDate() - DRAFT_EXPIRY_DAYS);
  
  Object.keys(drafts).forEach((pageId) => {
    const draftDate = new Date(drafts[pageId].updatedAt);
    if (draftDate < expiryDate) {
      delete drafts[pageId];
    }
  });
  
  saveAllDrafts(drafts);
}
import { atom } from "jotai";

export interface LocalDraft {
  pageId: string;
  title: string;
  content: any;
  updatedAt: string;
  originalUpdatedAt: string;
}

export const draftAtom = atom<LocalDraft | null>(null);

export const showDraftRestoreAtom = atom(false);
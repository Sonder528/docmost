import { atom } from "jotai";
import { Editor } from "@tiptap/core";
import { LocalDraft } from "../services/draft-service";

export const pageEditorAtom = atom<Editor | null>(null);

export const titleEditorAtom = atom<Editor | null>(null);

export const readOnlyEditorAtom = atom<Editor | null>(null);

export const yjsConnectionStatusAtom = atom<string>("");

export const showAiMenuAtom = atom(false);

export const showLinkMenuAtom = atom(false);

export const draftAtom = atom<LocalDraft | null>(null);

export const showDraftRestoreAtom = atom(false);

import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";
import { SpaceTreeNode } from "@/features/page/tree/types";
import { appendNodeChildren } from "../utils";
import { OpenMap } from "react-arborist/dist/main/state/open-slice";

export const treeDataAtom = atom<SpaceTreeNode[]>([]);

export const appendNodeChildrenAtom = atom(
  null,
  (
    get,
    set,
    { parentId, children }: { parentId: string; children: SpaceTreeNode[] }
  ) => {
    const currentTree = get(treeDataAtom);
    const updatedTree = appendNodeChildren(currentTree, parentId, children);
    set(treeDataAtom, updatedTree);
  }
);

export const treeSearchTermAtom = atom<string>("");

interface TreeState {
  openState: OpenMap;
  scrollTop: number;
}

interface TreeStateBySpace {
  [spaceId: string]: TreeState;
}

const defaultTreeState: TreeState = {
  openState: {},
  scrollTop: 0,
};

export const treeStateBySpaceAtom = atomWithStorage<TreeStateBySpace>(
  "docmost-tree-state",
  {}
);

export const getTreeStateForSpaceAtom = atom(
  (get) => (spaceId: string): TreeState => {
    const stateBySpace = get(treeStateBySpaceAtom);
    return stateBySpace[spaceId] || { ...defaultTreeState };
  }
);

export const setTreeStateForSpaceAtom = atom(
  null,
  (
    get,
    set,
    { spaceId, updates }: { spaceId: string; updates: Partial<TreeState> }
  ) => {
    const stateBySpace = get(treeStateBySpaceAtom);
    const currentState = stateBySpace[spaceId] || { ...defaultTreeState };
    const newState = { ...currentState, ...updates };
    set(treeStateBySpaceAtom, {
      ...stateBySpace,
      [spaceId]: newState,
    });
  }
);
